# iRacing Guide

Free, static iRacing buy planner. Pick tracks, see the car each needs, save plans in the browser. No server, no cost.

Live: https://egety.github.io/iracing_guide/

## Run locally

```bash
python3 -m http.server 8765
```

Open http://localhost:8765/

## Notes

- Plans are stored in `localStorage` (`iracing.plans`, `iracing.current`), per address.
- Track prices added for 2027 S1 are assumed $14.95.
