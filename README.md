# Chess Opening Explorer

**Final Project – Front-End Web Development**  
**Hugo Cruz | New College of Florida | Fall 2026**

## About the Project

Chess Opening Explorer is a React application I created to help beginner and intermediate chess players learn different openings and their variations.

One problem newer chess players face is knowing a few opening moves but not knowing how to continue when their opponent plays something different. I wanted to create a simple way for players to explore openings and practice their moves on an interactive chessboard.

My project was inspired by Chess.com's Opening Explorer, but I wanted to focus more on learning and practicing openings rather than playing full chess games.

## User Persona

**Name:** Alex  
**Age:** 20  
**Background:** A college student who enjoys playing chess online and has a rapid rating around 900.

Alex understands the basic rules of chess and knows a few openings but struggles when opponents play variations he is unfamiliar with. He wants a simple way to study different openings and understand how they develop without having to search through multiple websites.

## Features

The website has four main sections:

### Home

- Interactive chessboard
- White and Black color selection
- Opening and variation dropdowns
- Automatic opponent responses based on the selected opening
- Feedback for incorrect and illegal moves
- Opening descriptions, strategies, and common mistakes
- Suggested moves
- Back, Next, and Restart buttons
- Three educational chess videos

### Openings

- Browse through 3,865 chess opening entries
- Search for openings by name
- View opening names, ECO codes, and PGN move sequences

### Videos

- Six educational chess videos from GothamChess
- Video thumbnails and direct links to YouTube
- Resources for learning chess and different openings

### About

- Information about the project
- Technologies used
- Dataset information and total number of openings

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Components, props, state, and conditional rendering |
| JavaScript | Website functionality and user interactions |
| JSX | Structure of React components |
| CSS | Website styling and responsive layout |
| Vite | Development and production builds |
| chess.js | Chess rules, move validation, and board positions |
| react-chessboard | Interactive chessboard |
| Python | Dataset preparation |
| Pandas | Combining and converting dataset files |
| JSON | Storing chess opening data |
| GitHub | Version control and project hosting |
| Vercel | Website deployment |

## Data Source

The application uses the public [Lichess Chess Openings Dataset](https://github.com/lichess-org/chess-openings).

The original dataset contains five TSV files. I used Python and Pandas to combine these files, add unique IDs, and convert the data into a single JSON file containing **3,865 opening entries**.

Each opening contains:

- **ID:** A unique identifier for each opening entry.
- **Name:** The name of the opening or variation.
- **ECO:** Encyclopaedia of Chess Openings classification code.
- **PGN:** Portable Game Notation, which contains the sequence of chess moves.

The React application loads the dataset from `public/data/openings.json` using `fetch()`.

I also included a smaller JavaScript array containing descriptions, strategies, and common mistakes for eight popular opening families.

## Available Practice Openings

| White | Black |
|---|---|
| Queen's Gambit | Sicilian Defense |
| Italian Game | French Defense |
| Ruy Lopez | Caro-Kann Defense |
| London System | King's Indian Defense |

The Home page focuses on these eight opening families to avoid overwhelming newer players, while the Openings section allows users to browse the complete dataset.

## Project Structure

```text
ChessOpeningExplorer/
├── README.md
└── chess-opening-explorer/
    ├── data/
    │   └── raw/
    ├── public/
    │   └── data/
    │       └── openings.json
    ├── scripts/
    │   └── prepare_openings.py
    ├── src/
    │   ├── components/
    │   │   ├── ChessBoard.jsx
    │   │   ├── MoveSuggestions.jsx
    │   │   ├── OpeningDetails.jsx
    │   │   ├── OpeningLibrary.jsx
    │   │   ├── OpeningSelector.jsx
    │   │   ├── PageHeader.jsx
    │   │   ├── Practice.jsx
    │   │   ├── VideoCard.jsx
    │   │   └── VideoList.jsx
    │   ├── data/
    │   │   ├── openings.js
    │   │   └── videos.js
    │   ├── utils/
    │   │   └── openingUtils.js
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── package.json
    ├── index.html
    └── vite.config.js
```

## How to Run the Project

Make sure Node.js and npm are installed.

**1. Clone the repository:**

```bash
git clone https://github.com/Hugo-NCF/ChessOpeningExplorer.git
```

**2. Open the project folder:**

```bash
cd ChessOpeningExplorer/chess-opening-explorer
```

**3. Install the dependencies:**

```bash
npm install
```

**4. Start the application:**

```bash
npm run dev
```

Open the local address displayed in the terminal.

To create a production build, run:

```bash
npm run build
```

## User Testing

I had two people test my application and provide feedback on its functionality, usability, and overall design.

### Tester 1 – Darius

- Noticed that some opening variations have repeated names. For example, three different variations of the London System are all displayed as "London System."
- This makes it difficult for users to distinguish between certain variations when selecting an opening.

### Tester 2 – Salvatore

- Suggested making sure the Next button plays one move from each side.
- Recommended adding a Play button that automatically plays through the opening one move at a time, similar to Chess.com.
- Suggested explaining that users should have a basic understanding of how chess pieces move before using the application.
- Recommended expanding the Videos section to include full-game analysis and content from other chess creators, such as Hikaru Nakamura and agadmator, rather than only featuring GothamChess.

### Feedback Summary

The feedback helped me identify several areas where the website could be improved. In particular, I learned that opening variations with identical names can be confusing and that users may benefit from additional playback controls and a wider variety of educational resources.

The current Next button already advances one move from each side when both moves are available. Automatic playback, clearer variation names, a basic chess knowledge disclaimer, and additional video categories are improvements identified through user testing.

## Challenges and What I Learned

One of the main challenges was connecting the chess opening dataset to the interactive chessboard. I needed to make sure the board displayed the correct position as the user moved forward or backward through an opening.

Another challenge was organizing thousands of opening variations while keeping the website simple and easy to use.

Throughout this project, I gained more experience with:

- Creating and reusing React components
- Passing information and functions through props
- Managing state using `useState`
- Loading data using `useEffect` and `fetch()`
- Conditional rendering
- Searching and filtering datasets
- Handling user interactions and errors
- Integrating external JavaScript libraries
- Creating responsive layouts using CSS
- Using GitHub for version control

This project allowed me to combine what I learned throughout the course with something I personally enjoy.

## Future Improvements

Some features I would like to add in the future include:

- Making opening variations with identical names easier to distinguish
- Adding an automatic Play button
- Adding a message explaining the basic chess knowledge needed
- Including more chess creators and full-game analysis videos
- Organizing educational videos into categories
- Adding more opening families to practice
- Providing more detailed explanations for individual moves
- Allowing users to explore alternative moves
- Tracking the user's opening practice progress

## Deployment

**GitHub Repository:** [Chess Opening Explorer](https://github.com/Hugo-NCF/ChessOpeningExplorer)

**Vercel Website:** https://chessopeningexplorer.vercel.app/

## Credits and Resources

- [Lichess Chess Openings](https://github.com/lichess-org/chess-openings) – Chess opening dataset
- [GothamChess](https://www.youtube.com/@GothamChess) – Educational chess videos
- [chess.js](https://github.com/jhlywa/chess.js) – Chess game logic
- [react-chessboard](https://github.com/Clariity/react-chessboard) – Interactive chessboard
- [React](https://react.dev/) – Front-end development
- [Vite](https://vite.dev/) – Development and build tool

---

Developed by Hugo Cruz for the Front-End Web Development course at New College of Florida.