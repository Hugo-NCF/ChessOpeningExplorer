# Chess Opening Explorer — starter template

A React/Vite starter for an educational chess opening explorer. CSS and layout are provided; component logic is intentionally unfinished for the student to implement.

## Run
Use Node.js 18+ (Node 22 recommended). Run `npm install`, then `npm run dev`. Run `npm run build` before deploying.

## Implementation order
1. PageHeader: title and problem statement props.
2. VideoCard and VideoList: verified educational video links and reusable cards.
3. OpeningSelector: controlled color and opening inputs; Start callback.
4. ChessBoard: chess.js game state in App, board position and legal move callback. react-chessboard v4 uses position, boardOrientation and onPieceDrop props.
5. MoveSuggestions: render moves from a selected opening, then add real opening statistics from https://explorer.lichess.ovh/masters?play=e2e4 (verify browser access and handle errors). API moves are UCI and SAN; statistics are not instructional recommendations by themselves.
6. App: state, useEffect, fetching, loading/error/empty states, selection, reset and move history. Keep opening lines distinct from statistical suggestions.

The initial board is intentionally read-only and controls disabled. No API calls or real videos are implemented yet. Verify dependency installation and build locally; this template was not built in the generation environment.
