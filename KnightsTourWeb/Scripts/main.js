//http://helephant.com/2012/07/14/javascript-function-declaration-vs-expression/
var getDivId = function (row, col) {
    return "h" + row + col;
};

function Position(row, col) {
    this.x = row;
    this.y = col;
}

var invPosForLevels1To4 = function () {
    return [];
};

var invPosForMiddle4 = function () {
    var invPos = [], j = 0, i;

    for (i = 0; i < 8; i++) {
        invPos[j++] = new Position(i, 0);
        invPos[j++] = new Position(i, 1);
        invPos[j++] = new Position(i, 6);
        invPos[j++] = new Position(i, 7);
    }

    return invPos;
};

var invPosForSmallPlus = function () {
    var invPos = [], j = 0;

    invPos[j++] = new Position(3, 0);
    invPos[j++] = new Position(3, 1);
    invPos[j++] = new Position(3, 2);
    invPos[j++] = new Position(3, 3);
    invPos[j++] = new Position(3, 4);
    invPos[j++] = new Position(3, 5);
    invPos[j++] = new Position(3, 6);
    invPos[j++] = new Position(0, 3);
    invPos[j++] = new Position(1, 3);
    invPos[j++] = new Position(2, 3);
    invPos[j++] = new Position(4, 3);
    invPos[j++] = new Position(5, 3);
    invPos[j++] = new Position(6, 3);
    invPos[j++] = new Position(1, 1);
    invPos[j++] = new Position(5, 1);
    invPos[j++] = new Position(1, 5);
    invPos[j++] = new Position(5, 5);

    return invPos;
};

var invPosForCrossConnexion = function () {
    var invPos = [], j = 0;

    invPos[j++] = new Position(4, 0);
    invPos[j++] = new Position(4, 1);
    invPos[j++] = new Position(4, 2);
    invPos[j++] = new Position(4, 3);
    invPos[j++] = new Position(5, 3);
    invPos[j++] = new Position(6, 3);
    invPos[j++] = new Position(7, 3);
    invPos[j++] = new Position(0, 4);
    invPos[j++] = new Position(1, 4);
    invPos[j++] = new Position(2, 4);
    invPos[j++] = new Position(3, 4);
    invPos[j++] = new Position(3, 5);
    invPos[j++] = new Position(3, 6);
    invPos[j++] = new Position(3, 7);

    return invPos;
};

var invPosForBigPlus = function () {
    var invPos = [], j = 0;

    invPos[j++] = new Position(0, 0);
    invPos[j++] = new Position(1, 0);
    invPos[j++] = new Position(0, 1);
    invPos[j++] = new Position(1, 1);
    invPos[j++] = new Position(6, 0);
    invPos[j++] = new Position(7, 0);
    invPos[j++] = new Position(6, 1);
    invPos[j++] = new Position(7, 1);
    invPos[j++] = new Position(0, 6);
    invPos[j++] = new Position(1, 6);
    invPos[j++] = new Position(0, 7);
    invPos[j++] = new Position(1, 7);
    invPos[j++] = new Position(6, 6);
    invPos[j++] = new Position(7, 6);
    invPos[j++] = new Position(6, 7);
    invPos[j++] = new Position(7, 7);

    return invPos;
};

var invPosForNoCorners = function () {
    var invPos = [], j = 0;

    invPos[j++] = new Position(0, 0);
    invPos[j++] = new Position(0, 7);
    invPos[j++] = new Position(7, 0);
    invPos[j++] = new Position(7, 7);
    invPos[j++] = new Position(2, 3);
    invPos[j++] = new Position(2, 4);
    invPos[j++] = new Position(3, 3);
    invPos[j++] = new Position(3, 4);
    invPos[j++] = new Position(4, 3);
    invPos[j++] = new Position(4, 4);
    invPos[j++] = new Position(5, 3);
    invPos[j++] = new Position(5, 4);

    return invPos;
};

var invPosForMagic7 = function () {
    var invPos = [], j = 0;

    invPos[j++] = new Position(0, 0);
    invPos[j++] = new Position(0, 6);
    invPos[j++] = new Position(6, 0);
    invPos[j++] = new Position(6, 6);
    invPos[j++] = new Position(1, 2);
    invPos[j++] = new Position(2, 1);
    invPos[j++] = new Position(4, 1);
    invPos[j++] = new Position(5, 2);
    invPos[j++] = new Position(5, 4);
    invPos[j++] = new Position(4, 5);
    invPos[j++] = new Position(2, 5);
    invPos[j++] = new Position(1, 4);

    return invPos;
};

var invPosForWaterfall = function () {
    var invPos = [], j = 0;

    invPos[j++] = new Position(1, 0);
    invPos[j++] = new Position(1, 1);
    invPos[j++] = new Position(1, 2);
    invPos[j++] = new Position(3, 3);
    invPos[j++] = new Position(5, 4);
    invPos[j++] = new Position(5, 5);
    invPos[j++] = new Position(5, 6);

    return invPos;
};

var invPosForZigZag = function () {
    var invPos = [], j = 0;

    invPos[j++] = new Position(0, 1);
    invPos[j++] = new Position(1, 1);
    invPos[j++] = new Position(2, 1);
    invPos[j++] = new Position(0, 7);
    invPos[j++] = new Position(1, 7);
    invPos[j++] = new Position(2, 7);
    invPos[j++] = new Position(5, 0);
    invPos[j++] = new Position(6, 0);
    invPos[j++] = new Position(7, 0);
    invPos[j++] = new Position(5, 6);
    invPos[j++] = new Position(6, 6);
    invPos[j++] = new Position(7, 6);

    return invPos;
};

var getInvalidPositionsByLevelNum = function (levelNum) {
    var invPos = {
        1: invPosForLevels1To4,
        2: invPosForLevels1To4,
        3: invPosForLevels1To4,
        4: invPosForLevels1To4,
        5: invPosForMiddle4,
        6: invPosForSmallPlus,
        7: invPosForCrossConnexion,
        8: invPosForBigPlus,
        9: invPosForNoCorners,
        10: invPosForWaterfall,
        11: invPosForMagic7,
        12: invPosForZigZag
    };

    return invPos[levelNum]();
};

var getBoardSizeFromLevelNum = function (levelNum) {
    var levels = {
        1: 5,
        2: 6,
        3: 7,
        4: 8,
        5: 8,
        6: 7,
        7: 8,
        8: 8,
        9: 8,
        10: 7,
        11: 7,
        12: 8
    };

    return levels[levelNum];
};

var getDivToBeAdded = function (forDisplay, className, row, col) {
    if (forDisplay) {
        return '<div class="' + className + ' transparent">00</div>';
    }
    return (className.indexOf('disabled') >= 0) ? '<div class="' + className + ' transparent" id=' + getDivId(row, col) + '>00</div>'
            : '<div class="' + className + ' transparent clickable" id=' + getDivId(row, col) + '>00</div>';
};

var setClassName = function (row, col, forDisplay) {
    if ((col + row) % 2 === 0) {
        return forDisplay ? "whiteDisplay" : "white";
    }
    return forDisplay ? "blackDisplay" : "black";
};

var refTableModule = (function () {
    var refTable, size, verticalMoves = [-1, -2, -2, -1, 1, 2, 2, 1], horizontalMoves = [2, 1, -1, -2, -2, -1, 1, 2], moveNumber = 0;

    return {
        createRefTableAndHtml: function (levelNum, forDisplay) {
            moveNumber = 0; // reset this when ref table is created
            size = getBoardSizeFromLevelNum(levelNum);
            var invPos = getInvalidPositionsByLevelNum(levelNum), localRefTable = [], row, col, i, className, buffer = [];
            for (row = 0; row < size; row++) {
                localRefTable[row] = [];
                for (col = 0; col < size; col++) {
                    localRefTable[row][col] = 0;
                }
            }

            if (invPos && invPos.length > 0) {
                for (i = 0; i < invPos.length; i++) {
                    localRefTable[invPos[i].x][invPos[i].y] = 99;
                }
            }

            if (!forDisplay) {
                refTable = localRefTable;
            }

            i = 0;
            for (row = 0; row < size; row++) {
                for (col = 0; col < size; col++) {
                    if (localRefTable[row][col] === 99) { // invalid moves
                        if ((col + row) % 2 === 0) {
                            className = forDisplay ? 'disabledWhiteDisplay' : 'disabledWhite';

                        } else {
                            className = forDisplay ? 'disabledBlackDisplay' : 'disabledBlack';
                        }
                    } else {
                        className = setClassName(row, col, forDisplay);
                    }
                    buffer[i++] = getDivToBeAdded(forDisplay, className, row, col);
                }
                buffer[i++] = "<br/>";
            }
            return buffer.join('');
        },

        setHouseAsLanded: function (row, col) {
            refTable[row][col] = 99;
            moveNumber++; // the house number increments every time a house it set as 'landed'.
        },

        getMoveNumber: function () {
            if (moveNumber < 10) {
                return "0" + moveNumber;
            }
            return moveNumber;
        },

        getValidDivs: function (row, col) {
            var validDivs = [], counter = 0, k;

            for (k = 0; k < 8; k++) {
                row += horizontalMoves[k];
                col += verticalMoves[k];
                if (row >= 0 && col >= 0 && row < size && col < size) {
                    if (refTable[row][col] !== 99) {
                        validDivs[counter++] = "#" + getDivId(row, col);
                    }
                }
                row -= horizontalMoves[k];
                col -= verticalMoves[k];
            }

            return validDivs;
        }
    };

}());

var createBoard = function (levelNum, forDisplay) {
    return refTableModule.createRefTableAndHtml(levelNum, forDisplay);
};

var getTarget = function (levelNum) {
    var targets = {
        1: 22,
        2: 33,
        3: 47,
        4: 64,
        5: 29,
        6: 32,
        7: 45,
        8: 45,
        9: 47,
        10: 27,
        11: 32,
        12: 49
    };

    return targets[levelNum];
};

var getTargetText = function (levelNum) {
    var target = getTarget(levelNum);

    return "Target: " + target;
};

var getLevelName = function (levelNum) {
    //http://www.jquery4u.com/javascript/shorthand-javascript-techniques/
    var cases = {
        1: '5x5',
        2: '6x6',
        3: '7x7',
        4: '8x8',
        5: 'Middle 4',
        6: 'Small Plus',
        7: 'Cross Connexion',
        8: 'Big Plus',
        9: 'No Corners',
        10: 'Waterfall',
        11: 'Magic 7',
        12: 'Zig Zag'
    }, levelName = '';

    if (cases[levelNum]) {
        levelName = cases[levelNum];
    }

    return levelName;
};

var disableAllHouses = function () {
    $(".clickable").off();
    $("div").removeClass("clickable");
    $("div").removeClass("highlight");
};

var showValidMoves = function (row, col) {
    var validDivs = refTableModule.getValidDivs(row, col), i, len, currentLevel, target;

    if (validDivs && validDivs.length > 0) {
        len = validDivs.length;
        for (i = 0; i < len; i++) {
            $(validDivs[i]).addClass('clickable highlight');
        }

        $(".clickable").on('click', function () {
            var clickedId = $(this).attr('id'), currentRow = parseInt(clickedId[1], 10), currentCol = parseInt(clickedId[2], 10);
            disableAllHouses();
            if ((currentRow + currentCol) % 2 !== 0) {//if it is a black house, make color as white
                $(this).addClass("whiteText");
            }
            refTableModule.setHouseAsLanded(currentRow, currentCol);
            $(this).removeClass("transparent");
            $(this).text(refTableModule.getMoveNumber());
            showValidMoves(currentRow, currentCol);
        });

    } else {
        currentLevel = $("#board").data('currentLevel');
        target = getTarget(currentLevel);
        if (refTableModule.getMoveNumber() >= target) {
            $("#successMessage").show();
            $("#failureMessage").hide();

            if (currentLevel === 12) {
                $("#continue").hide();
                $("#successMessage").text("Congratulations, seems like you've got 'em all!");
            } else {
                $("#continue").show();
            }
        } else {
            $("#failureMessage").show();
            $("#successMessage").hide();
        }
        $("#gameStatus").fadeIn();
    }
};

var displayBoard = function (levelSelected) {
    var boardHtml = createBoard(levelSelected, false);
    boardHtml = "<div class='target'>" + getTargetText(levelSelected) + "</div>" + boardHtml;

    $("#levels").hide();

    $('#title').text(getLevelName(levelSelected));
    $("#board").html(boardHtml).data('currentLevel', levelSelected).show();
    $(".clickable").on('click', function () {
        var clickedId = $(this).attr('id'), currentRow = parseInt(clickedId[1], 10), currentCol = parseInt(clickedId[2], 10);
        disableAllHouses();
        if ((currentRow + currentCol) % 2 !== 0) {//if it is a black house, make color as white
            $(this).addClass("whiteText");
        }
        refTableModule.setHouseAsLanded(currentRow, currentCol);
        $(this).removeClass("transparent");
        $(this).text(refTableModule.getMoveNumber());
        showValidMoves(currentRow, currentCol);
    });
};

var replayOrTryAgain = function () {
    var currentLevel = $("#board").data('currentLevel');
    displayBoard(currentLevel);
    $("#gameStatus").hide();
};

var fillSet1 = function () {
    $("#title").text("Set 1");

    $("#topLeft").html(createBoard(1, true)).data('level', 1);
    $("#topRight").html(createBoard(2, true)).data('level', 2);
    $("#bottomLeft").html(createBoard(3, true)).data('level', 3);
    $("#bottomRight").html(createBoard(4, true)).data('level', 4);

    $("#topLeftTitle").text(getLevelName(1));
    $("#topRightTitle").text(getLevelName(2));
    $("#bottomLeftTitle").text(getLevelName(3));
    $("#bottomRightTitle").text(getLevelName(4));

    $("#topLeftTarget").text(getTargetText(1));
    $("#topRightTarget").text(getTargetText(2));
    $("#bottomLeftTarget").text(getTargetText(3));
    $("#bottomRightTarget").text(getTargetText(4));

    $("#set1").addClass("active");

    $("#content").fadeIn();
};

var fillSet2 = function () {
    $("#title").text("Set 2");

    $("#topLeft").html(createBoard(5, true)).data('level', 5);
    $("#topRight").html(createBoard(6, true)).data('level', 6);
    $("#bottomLeft").html(createBoard(7, true)).data('level', 7);
    $("#bottomRight").html(createBoard(8, true)).data('level', 8);

    $("#topLeftTitle").text(getLevelName(5));
    $("#topRightTitle").text(getLevelName(6));
    $("#bottomLeftTitle").text(getLevelName(7));
    $("#bottomRightTitle").text(getLevelName(8));

    $("#topLeftTarget").text(getTargetText(5));
    $("#topRightTarget").text(getTargetText(6));
    $("#bottomLeftTarget").text(getTargetText(7));
    $("#bottomRightTarget").text(getTargetText(8));

    $("#set2").addClass("active");

    $("#content").fadeIn();
};

var fillSet3 = function () {
    $("#title").text("Set 3");

    $("#topLeft").html(createBoard(9, true)).data('level', 9);
    $("#topRight").html(createBoard(10, true)).data('level', 10);
    $("#bottomLeft").html(createBoard(11, true)).data('level', 11);
    $("#bottomRight").html(createBoard(12, true)).data('level', 12);

    $("#topLeftTitle").text(getLevelName(9));
    $("#topRightTitle").text(getLevelName(10));
    $("#bottomLeftTitle").text(getLevelName(11));
    $("#bottomRightTitle").text(getLevelName(12));

    $("#topLeftTarget").text(getTargetText(9));
    $("#topRightTarget").text(getTargetText(10));
    $("#bottomLeftTarget").text(getTargetText(11));
    $("#bottomRightTarget").text(getTargetText(12));

    $("#set3").addClass("active");

    $("#content").fadeIn();
};

var removeActiveClass = function() {
    $(".activable").removeClass("active");
};

$(function () {
    fillSet1();

    $('#help').dialog({
        appearence: null,
        applyClass: 'swing'
    });
    $('#about').dialog({
        appearence: null,
        applyClass: 'swing'
    });
});

$("#set1").click(function (e) {
    $("#levels").show();
    $("#board").hide();
    $("#gameStatus").hide();
    $("#content").hide();
    removeActiveClass();
    fillSet1();
    e.preventDefault();
});

$("#set2").click(function (e) {
    $("#levels").show();
    $("#board").hide();
    $("#gameStatus").hide();
    $("#content").hide();
    removeActiveClass();
    fillSet2();
    e.preventDefault();
});

$("#set3").click(function (e) {
    $("#levels").show();
    $("#board").hide();
    $("#gameStatus").hide();
    $("#content").hide();
    removeActiveClass();
    fillSet3();
    e.preventDefault();
});

$("#topLeft").click(function (e) {
    var levelSelected = $(this).data('level');
    displayBoard(levelSelected);
    e.preventDefault();
});

$("#topRight").click(function (e) {
    var levelSelected = $(this).data('level');
    displayBoard(levelSelected);
    e.preventDefault();
});

$("#bottomLeft").click(function (e) {
    var levelSelected = $(this).data('level');
    displayBoard(levelSelected);
    e.preventDefault();
});

$("#bottomRight").click(function (e) {
    var levelSelected = $(this).data('level');
    displayBoard(levelSelected);
    e.preventDefault();
});

$("#tryAgain").click(function(e) {
    replayOrTryAgain();
    e.preventDefault();
});

$("#replay").click(function (e) {
    replayOrTryAgain();
    e.preventDefault();
});

$("#continue").click(function (e) {
    var currentLevel = $("#board").data('currentLevel');
    displayBoard(currentLevel + 1);
    $("#gameStatus").hide();
    e.preventDefault();
});