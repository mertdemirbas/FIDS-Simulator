# FIDS Simulator

**[Live demo](https://mertdemirbas.github.io/FIDS-Simulator/)**

[![Tests](https://github.com/mertdemirbas/FIDS-Simulator/actions/workflows/tests.yml/badge.svg)](https://github.com/mertdemirbas/FIDS-Simulator/actions/workflows/tests.yml)

A standalone browser demonstration of a Flight Information Display System. All flight identifiers, schedules and updates are synthetic. This project is independent of any airport, airline, or commercial FIDS implementation.

## Run
Use `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and open http://localhost:8000 in a modern browser. No packages or external services.

## Features
Arrival/departure boards, time and city, gate/status updates, Turkish/English labels and optional automatic language rotation. Estimated times alternate with status every five seconds. Changed cells have a flip-inspired transition; reduced-motion is respected. The demo operates on a small in-memory dataset; it is not a real-time flight feed. No connection to airport systems.

## Tests
Run `node --test model.test.mjs` with Node 20+. Model tests cover ordering, time rollover, translation, immutable updates and alternate information display. Browser layout/animation and accessibility need manual review.

## Roadmap
Per-character animation integration with SplitFlap, configurable display layouts, scenario files and replayable simulation events. No production connectivity planned in this version.

## License
MIT. Contributions welcome; use synthetic data only.

## Related projects

- [SplitFlap](https://github.com/mertdemirbas/SplitFlap) — Character-level browser animation.

These are independent early-stage projects; the links do not imply implemented integrations.
