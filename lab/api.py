from pathlib import Path
import json
from fastapi import FastAPI, HTTPException

app = FastAPI(title="Predictive Pricing Intelligence")
data = json.loads(Path(__file__).with_name("scenarios.json").read_text())

@app.get("/prices/{sku}")
def prices(sku: str, market: int = 100, weekend: bool = False, stock: int = 120):
    if sku not in data or market not in range(90,111,5) or not 1 <= stock <= 300:
        raise HTTPException(422, "Invalid SKU, market index or stock")
    d = data[sku]
    demand = d["curves"][int(weekend)][(market-90)//5]
    points = []
    for i, qty in enumerate(demand):
        price = round(d["base"]*(80+i)/100,2)
        points.append(dict(price=price, units=min(stock,qty),
                           contribution=round((price-d["cost"])*min(stock,qty),2)))
    return dict(sku=sku, currency="USD", synthetic=True, baseline=points[20],
                best=max(points,key=lambda p:p["contribution"]), scenarios=points)

