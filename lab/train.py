"""Rebuild the static price scenarios. All observations are synthetic."""
import json, sqlite3
from pathlib import Path
import numpy as np
from sklearn.linear_model import LinearRegression
from xgboost import XGBRegressor

rng = np.random.default_rng(312)
db = sqlite3.connect(':memory:')
db.execute('CREATE TABLE sales (sku TEXT, day INT, price REAL, market REAL, units INT)')
output = {}
for sku, price, cost, volume, exponent in [
        ('NB-10', 60, 34, 100, 2.6), ('VT-51', 120, 74, 60, 2.1),
        ('OX-42', 300, 194, 38, 3.3)]:
    for day in range(420):
        own = price * rng.uniform(.78, 1.22)
        market = price * rng.uniform(.88, 1.12)
        mean = volume * (own / price)**-exponent * (market / price)**1.3
        units = int(rng.poisson(mean * (1.22 if day % 7 >= 5 else 1)))
        if day in (354, 380, 401):
            units *= 3
        db.execute('INSERT INTO sales VALUES (?,?,?,?,?)', (sku, day, own, market, units))
    rows = np.array(db.execute("""
        SELECT log(price/?), log(market/?), day%7>=5, units
        FROM sales WHERE sku=? ORDER BY day
        """, (price, price, sku)).fetchall())
    # SQLite log() uses base ten. Convert both features to natural logs.
    rows[:, :2] *= np.log(10)
    x, y = rows[:, :3], rows[:, 3]
    reg = LinearRegression().fit(x[:280], np.log(y[:280]))
    tree = XGBRegressor(n_estimators=90, max_depth=3, learning_rate=.08,
                        random_state=312, n_jobs=1).fit(x[:280], y[:280])
    def predict(features):
        return np.array([np.full(len(features), y[:280].mean()),
                         np.exp(reg.predict(features)), tree.predict(features)])
    predictions = predict(x)
    errors = abs(predictions - y)
    validation = errors[:, 280:350].mean(axis=1)
    best = int(validation.argmin())
    threshold = np.quantile(errors[best, 280:350], .99)
    alerts = errors[best, 350:] > threshold
    grid = np.array([[np.log(p/100), np.log(m/100), w]
                     for w in (0, 1) for m in range(90,111,5) for p in range(80,121)])
    scenarios = predict(grid)[best].reshape(2,5,41)
    output[sku] = dict(base=price, cost=cost, elasticity=round(float(reg.coef_[0]),2),
        model=best, validation=validation.round(2).tolist(),
        mae=errors[:,350:].mean(axis=1).round(2).tolist(),
        curves=np.round(scenarios,2).tolist(),
        threshold=round(float(threshold),2),
        alerts=[[350+int(i),int(y[350+i]),round(float(predictions[best,350+i]),1)]
                for i in np.where(alerts)[0]])
    print(sku,best,output[sku]['mae'],output[sku]['alerts'])
Path(__file__).with_name('scenarios.json').write_text(json.dumps(output,allow_nan=False))

