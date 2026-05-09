var switchReplacement = function (level) {
    var cases = {
        1: doX,
        2: doY,
        3: doZ
    };
    if (cases[level]) {
        cases[level]();
    }
};

var doX = function () {
    console.log('doX');
};

var doY = function () {
    console.log('doY');
};

var doZ = function () {
    console.log('doZ');
};

$("#home").on("mouseover", "p", function () {
    $(this).toggleClass("highlight");
});

$("#home").on("mouseout", "p", function () {
    $(this).toggleClass("highlight");
});

var Position = function(row, col) {
    this.x = row;
    this.y = col;
};

$("#displaySet1").click(function () {
    $("#board").html("<div>some text<div class='clickable'>some more text</div></div>");

    //$(".clickable").off();

    $(".clickable").click(function () {
        console.log($(this).text());
    });

});


