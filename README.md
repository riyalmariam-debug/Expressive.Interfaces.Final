# Move at Your Own Pace

This project is about feeling pressured to keep moving forward, even when you need time to figure out what you want. It connects the idea of moving homes with making changes in your life.

The website has six scenes. It starts with pressure, gives the visitor a moment to pause, and ends with a choice about what they want to move toward. There is no score or right answer.

## How it works

Moving the pointer makes the pressure words more noticeable. A slider does the same thing. In the next scene, holding a circle for three seconds opens the discovery scene. There is also a button to continue without holding.

Moving the light, clicking a phrase, or using the keyboard uncovers three messages. After finding them, the visitor chooses clarity, space, belonging, or freedom. Each choice has a different ending.

## The code

- `index.html` contains the six scenes and their buttons.
- `style.css` controls the colours, layout, circles, animations, and smaller screen sizes.
- `script.js` handles the interactions using variables, functions, event listeners, and if statements.
- `citations.md` lists the course slides and other references.

The JavaScript remembers the scene number, the phrases that have been found, and the selected word. A timer checks how long the circle is held. Restart clears those choices and returns to the beginning.

The page includes keyboard controls, a help panel, and a Reduce motion button. It also follows the device's reduced-motion setting. Choices only last while the page is open. Nothing is uploaded or saved.

The stylesheet uses direct colour values, pixel sizes, Flexbox, and media queries for tablets and phones. CSS keyframes turn the entrance ring, move the pressure words, fade between scenes, and gently scale the ending circles. JavaScript changes the pressure words directly and adds a selected class to the chosen button.

All visual elements use HTML, CSS, and an SVG circle. There are no external images, audio files, or fonts.

Website: https://riyalmariam-debug.github.io/Expressive_Interfaces/

Repository: https://github.com/riyalmariam-debug/Expressive_Interfaces

Created for CCT 360, “The interface is the message.” 