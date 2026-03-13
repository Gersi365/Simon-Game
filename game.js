var buttonColours = ["red", "blue", "green", "yellow"];

var gamePattern = [];
var userClickedPattern = [];

var started = false;
var level = 0;

// 1. Zbulon shtypjen e tastierës për të filluar lojën
$(document).keypress(function() {
  if (!started) {
    $("#level-title").text("Level " + level);
    nextSequence();
    started = true;
  }
});

// 2. Menaxhon klikimet e përdoruesit mbi butonat
$(".btn").click(function() {
  var userChosenColour = $(this).attr("id");
  userClickedPattern.push(userChosenColour);

  playSound(userChosenColour);
  animatePress(userChosenColour);

  // Kontrollon përgjigjen duke dërguar indeksin e elementit të fundit të shtypur
  checkAnswer(userClickedPattern.length - 1);
});

// 3. Kontrollon nëse përdoruesi ka shtypur butonat e duhur
function checkAnswer(currentLevel) {
  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {

    // Nëse përdoruesi mbaroi të gjithë sekuencën e nivelit
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(function() {
        nextSequence();
      }, 1000);
    }

  } else {
    // Nëse përdoruesi gabon (Game Over)
    playSound("wrong");

    $("body").addClass("game-over");
    setTimeout(function() {
      $("body").removeClass("game-over");
    }, 200);

    $("#level-title").text("Game Over, Press Any Key to Restart");

    // Thërret funksionin për të resetuar lojën
    startOver();
  }
}

// 4. Gjeneron nivelin e radhës
function nextSequence() {
  userClickedPattern = []; // Resetohet vargu i lojtarit për nivelin e ri
  level++;
  $("#level-title").text("Level " + level);

  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColours[randomNumber];
  gamePattern.push(randomChosenColour);

  $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
  playSound(randomChosenColour);
}

// 5. Funksioni për të rinisur lojën nga fillimi (Step 10)
function startOver() {
  level = 0;
  gamePattern = [];
  started = false;
}

// 6. Funksioni për të luajtur audion
function playSound(name) {
  var audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}

// 7. Funksioni për animacionin e klikimit
function animatePress(currentColour) {
  $("#" + currentColour).addClass("pressed");
  setTimeout(function() {
    $("#" + currentColour).removeClass("pressed");
  }, 100);
}
