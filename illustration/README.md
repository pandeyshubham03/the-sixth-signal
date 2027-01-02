# Individual branch paintings

Each record in the four briefs files corresponds to one transition, ordered by source question, world, then canonical action. All five worlds have 49 transitions with four branches each. Question 1 is the opening. Question 50 leads to the report.

The ID is world-sourceQuestion-action. Worlds 0 through 4 are Glasswake, Skyreach, Sunvault, Verdant and Frostline. The action is the zero-based result of forkIndex after the player makes a choice. Button letters are shuffled. Always use the ID in the brief to save the painting.

Each file in game/frames is a whole scene made in one independent generation. Export as WebP at the original resolution with its exact ID as filename. Review the story, anatomy and framing for every painting before release. Keep previously released files intact. During the transition the game uses its older scene renderer for missing IDs.

Run node illustration/check.cjs --write to rebuild game/paintings.js. Run node illustration/check.cjs to compare the manifest to the files, detect identical content and print the remaining count and next IDs. Increment the paintings.js query string in game/play.html when publishing new art. Release images and manifest together. Check the deployed game after each release.
