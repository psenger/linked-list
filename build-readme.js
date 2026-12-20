const { join } = require('path')
const { generateMarkDownFile } = require('@psenger/markdown-fences')

;(async () => {
  await generateMarkDownFile(
    join(__dirname, '.README.md'),
    join(__dirname, 'README.md'),
    join(__dirname),
    [
      join(__dirname, 'src', 'com', 'cngr', 'linkedlist', 'LinkedList.js'),
      join(__dirname, 'src', 'com', 'cngr', 'linkedlist', 'Node.js')
    ],
    {
      'heading-depth': 3
    }
  )
})()
