# Just Thinking

I am writing a proof of concept for this game. I am not aiming for perfect. What do I want when I'm done? What am I trying to prove?

I want a game where a user configures their golfer and the game of golf plays out on its own. A full tournament, living and breathing, observable but not interactable.

Some things that might include

- A top-down view of the entire course, zoomable
- All golfers on the course visible at the same time, like they're really down there playing a tournament
- One player at a time highlighted, details about what they're doing, current score, shot tracers, etc
- Golfers arrive on the teebox at a set time and tee off
- A playing golfer progresses through the course like a normal golfer would, hole by hole
- Golfers behave as if there's a real tournament going on, they take longer to set up important shots, they stand behind the ball and take practice swings, they watch the ball as it flies, they walk to their ball between shots, they wait to shoot until the green is open, etc
- The course is laid out visually as a single image, but that image is accompanied by a data file which positions the various elements of the hole in code -- it lists tee box positions, hole positions, fairway vs rough vs bunker
- Weather exists and affects play
- Golfers intelligently aim and prepare for shots but are also subject to mistakes and must scramble when things go wrong
- There's a whole character creator, stats, avatar, etc
- Elevation matters in the game and can help model how the ball is affected by slope, uphill and downhill shots, etc
- The player can see visually what the golfer is thinking when they line up their shot -- maybe an aiming reticle appears, can see them cycling through possible shot shapes as a dotted shot tracer, switching clubs

Okay, that's a ton of stuff. Let's pare it down. I want to get the golfer working. The first step is to get a single golfer playing a single hole. They start on the tee box, line up the shot, hit it, and move progressively down the hole until they put it in the cup.

In scope

- A single golfer can autonomously play a single hole of golf
- Golfer and ball starts in fixed location
- Golfer has specific clubs he must choose from to play (not necessarily a full bag)
- Some debug/testing options to make things easier (play, pause, speed, etc)
- Some randomness in shot outcome

Out of scope

- Weather
- Multiple golfers (although I think that once I write one, two could work nearly as easily)
- Multiple holes
- Any kind of scoring other than keeping track of number of strokes for the single hole
- Character creation
- Stats
- Any kind of camera control
- Any kind of timing















In scope

- A single golfer can autonomously play a single hole of golf
  - [ ] Golfer can aim various shots based on where he is and where the hole is
  - [ ] Some randomness is applied to strokes -- distance and direction
  - [ ] Hole can end when ball collides with hole
  - [ ] Strokes are tracked
  - [ ] Golfer can walk from swing location to new ball location
- Golfer and ball starts in fixed location
- Golfer has specific clubs he must choose from to play (not necessarily a full bag)
- Some debug/testing options to make things easier (play, pause, speed, etc)
- Some randomness in shot outcome
































