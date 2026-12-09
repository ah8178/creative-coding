# Week 12 — Data Visualization: The Rhythm of the Subway

## Research question
How does the rhythm of New York City's subway system change between weekdays and weekends?

## Project
This p5.js sketch requests MTA Subway Hourly Ridership records from the NY Open Data API. It looks at the most recent 30 days, separates observations into weekdays and weekends, and calculates average recorded ridership for each hour. The two lines make it possible to compare the shape of the daily patterns.

## Data source
[MTA Subway Hourly Ridership (2020–present), NY Open Data](https://data.ny.gov/Transportation/MTA-Subway-Hourly-Ridership-2020-Present/wujg-7c2s).

## How to view
[Open the Week 12 project](https://ah8178.github.io/creative-coding/week12/).

## Reflection
See [REFLECTION.md](./REFLECTION.md).

## Limitations
The chart summarizes recorded ridership, not individual journeys or experiences. It does not explain why people travel, whether a train was crowded, how accessible a station was, or how riders felt. The API response is limited to 50,000 records, so the exact period and completeness of the returned sample should be checked when interpreting the chart.
