document.querySelector(".control-button span").onclick = function () {
  let yourName = prompt("Enter Your Name");
  if (yourName == null || yourName == "") {
    document.querySelector(".name span").innerHTML = "unknown";
  } else {
    document.querySelector(".name span").innerHTML = yourName;
  }
  document.querySelector(".control-button").remove();
};

//
let duration = 1000;
let blocksContainer = document.querySelector(".memory-game-blocks");
let blocks = Array.from(blocksContainer.children);
console.log(blocks);

// Create Range Of keys
// let orderRange=[...Array(blocks.length).keys()]

let orderRange = Array.from(Array(blocks.length).keys());

console.log(orderRange);
shuffle(orderRange);
console.log(orderRange);

// Add Order Css Property To Game Blocks
blocks.forEach((block, index) => {
  // Add css order property to Game Blocks
  block.style.order = orderRange[index];
  // Add click Event
  block.addEventListener("click", function () {
    flipBlock(block);
  });
});

// flip bloack function
function flipBlock(selectedBlock) {
  selectedBlock.classList.add("is-flipped");
  // collect all flipped cards
  let allFlippedBlocks = blocks.filter((flippedBlock) =>
    flippedBlock.classList.contains("is-flipped")
  );
  // console.log(allFlippedBlocks);
  if (allFlippedBlocks.length === 2) {
    // stop Clicking function
    stopClicking();
    checkMatchedBlocks(allFlippedBlocks[0], allFlippedBlocks[1])
  }
}
function stopClicking() {
  // Add class No clicking on main container
  blocksContainer.classList.add("no-clicking");
  setTimeout(() => {
    blocksContainer.classList.remove("no-clicking");
  }, duration);
}

// function check matched block
function checkMatchedBlocks(firstBlock, secondBlock) {
  let triesElement = document.querySelector(".tries span");
  if (firstBlock.dataset.technology === secondBlock.dataset.technology) {
    firstBlock.classList.remove("is-flipped");
    secondBlock.classList.remove("is-flipped");
    firstBlock.classList.add("has-matched");
    secondBlock.classList.add("has-matched");
  } else {
    triesElement.innerHTML = parseInt(triesElement.innerHTML) + 1;
    setTimeout(() => {
      firstBlock.classList.remove("is-flipped");
      secondBlock.classList.remove("is-flipped");
    }, duration);
  }
}

// shuffle function
function shuffle(array) {
  let current = array.length,
    temp,
    random;
  console.log("current", current);

  while (current > 0) {
    random = Math.floor(Math.random() * current);
    current--;
    temp = array[current]; //19
    array[current] = array[random]; //say 8
    array[random] = temp; //19
  }
  return array;
}
// 10 music 
// we can add more featuers
// time to end game / part to win / first 2 seconds to show photos
