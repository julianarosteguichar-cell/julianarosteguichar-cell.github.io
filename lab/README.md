# Predictive Pricing Intelligence

[Interactive demo](https://julianarosteguichar-cell.github.io/lab/) · [Spanish portfolio](https://julianarosteguichar-cell.github.io/)

Synthetic daily sales, one model per SKU. Prices are randomized independently, with a constant elasticity demand generator and weekend effects. This assumption favors the log model. Do not extrapolate to real sales or assume that the observed relationship in a business would be causal.

## Reproduce

Use Python 3.13 with SQLite math functions enabled. From this directory run:

    python -m pip install numpy==2.6.0 scikit-learn==1.10.0 xgboost==3.5.0
    python train.py
    python -m http.server 8080

The first 280 days fit the models. The next 70 select the lowest MAE and calibrate a residual alert threshold (99th percentile). The last 70 evaluate the fixed choice including deliberately tripled sales on zero-based days 354, 380 and 401. Other alerts are false positives. MAE is in units per day. The simulation maximizes (price − variable cost) × min(stock, expected units) on 41 candidate prices. This is a planning approximation, not expected profit under uncertain stockouts.

## Optional API

    docker build -t pricing-demo .
    docker run --rm -p 127.0.0.1:8000:8000 pricing-demo

Open /docs or /prices/NB-10?market=95&weekend=true&stock=100 on localhost port 8000. The API serves the same precomputed scenarios as the static site. No credentials or third-party model services needed.
