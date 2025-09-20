# Welcome To Nx Workspace Tech Talk

This project is a training to understand the main features of NX.dev.

## Challenge 1

Your goal is to configure "test" target inputs, making caching for the target more efficient. 
Think about which files do not impact the "test" target output and add them to the inputs array.
Make sure that the Nx cache is invalidated only when files inside the inputs array are changed.

## Challenge 2

1. Your goal is to make the “serve”, “test”, and “lint” targets execute using the built-in Nx executor nx:run-commands.
2. After the migration, remove the remaining npm scripts.
3. After the migration, also remove the npm script from the includedScripts property.

## Challenge 3

Your goal is to migrate targets "test" and "lint" to the corresponding plugin executors. 
For that, please use the Jest and Eslint Nx Plugins accordingly.
