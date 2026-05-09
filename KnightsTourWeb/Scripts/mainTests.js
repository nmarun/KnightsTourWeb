module('HTML rendering');
test('should set div id as h##', 1, function() {
    var divId = getDivId(2, 1);
    equal(divId, 'h21', 'div id is h##');
});

test('should not have clickable class for display divs', 1, function() {
    var divToBeAdded = getDivToBeAdded(true, 'white', 2, 1);
    equal(divToBeAdded.indexOf('clickable'), -1, 'no clickable class');
});

test('should not have clickable class for disabled divs', 1, function () {
    var divToBeAdded = getDivToBeAdded(true, 'whitedisabled', 2, 1);
    equal(divToBeAdded.indexOf('clickable'), -1, 'no clickable class');
});

test('should have clickable class for divs', 1, function () {
    var divToBeAdded = getDivToBeAdded(false, 'white', 2, 1);
    equal(divToBeAdded.indexOf('clickable')>0, true, 'has clickable class');
});

test('should set whiteDisplay as class', 1, function () {
    var className = setClassName(2, 0, true);
    equal(className, 'whiteDisplay', 'class name is whiteDisplay');
});

test('should set blackDisplay as class', 1, function () {
    var className = setClassName(2, 1, true);
    equal(className, 'blackDisplay', 'class name is blackDisplay');
});

test('should render target text appropriately', 1, function() {
    var targetText = getTargetText(1);
    equal(targetText, "Target: 22", 'text formatted correctly');
});

module('Invalid positions');
test('should have zero invalid positions for levels 1', 1, function() {
    var invPos = getInvalidPositionsByLevelNum(1);
    equal(invPos.length, 0, 'zero invalid positions for level 1');
});

test('should have zero invalid positions for levels 2', 1, function () {
    var invPos = getInvalidPositionsByLevelNum(2);
    equal(invPos.length, 0, 'zero invalid positions for level 2');
});

test('should have zero invalid positions for levels 3', 1, function () {
    var invPos = getInvalidPositionsByLevelNum(3);
    equal(invPos.length, 0, 'zero invalid positions for level 3');
});

test('should have zero invalid positions for levels 4', 1, function () {
    var invPos = getInvalidPositionsByLevelNum(4);
    equal(invPos.length, 0, 'zero invalid positions for level 4');
});

test('should have 32 invalid positions for level 5', 1, function() {
    var invPos = getInvalidPositionsByLevelNum(5);
    equal(invPos.length, 32, '32 invalid positions for level 5');
});

test('should have 17 invalid positions for level 6', 1, function () {
    var invPos = getInvalidPositionsByLevelNum(6);
    equal(invPos.length, 17, '17 invalid positions for level 6');
});

test('should have 14 invalid positions for level 7', 1, function () {
    var invPos = getInvalidPositionsByLevelNum(7);
    equal(invPos.length, 14, '14 invalid positions for level 7');
});

test('should have 16 invalid positions for level 8', 1, function () {
    var invPos = getInvalidPositionsByLevelNum(8);
    equal(invPos.length, 16, '16 invalid positions for level 8');
});

test('should have 12 invalid positions for level 9', 1, function () {
    var invPos = getInvalidPositionsByLevelNum(9);
    equal(invPos.length, 12, '12 invalid positions for level 9');
});

test('should have 7 invalid positions for level 10', 1, function () {
    var invPos = getInvalidPositionsByLevelNum(10);
    equal(invPos.length, 7, '7 invalid positions for level 10');
});

test('should have 12 invalid positions for level 11', 1, function () {
    var invPos = getInvalidPositionsByLevelNum(11);
    equal(invPos.length, 12, '12 invalid positions for level 11');
});

test('should have 12 invalid positions for level 12', 1, function () {
    var invPos = invPosForZigZag();
    equal(invPos.length, 12, '12 invalid positions for level 12');
});

module('Chess board');
test('should have 25 divs for level 1', 1, function() {
    var outputHtml = createBoard(1, false);
    var divCount = outputHtml.match(/div>/g).length;
    equal(divCount, 25, '25 divs');
});

test('should not have any reference of disabled class for level 3', 1, function () {
    var outputHtml = createBoard(3, false);
    equal(outputHtml.indexOf('disabled'), -1, 'all classes enabled');
});

test('should have 17 references of disabled class for level 6', 1, function () {
    var outputHtml = createBoard(6, false);
    var disabledClassCount = outputHtml.match(/disabled/g).length;
    equal(disabledClassCount, 17, '17 divs disabled');
});

test('should show moveNumber with leading zero if lesser than 10', 1, function () {
    createBoard(4, false);
    refTableModule.setHouseAsLanded(2, 2);
    refTableModule.setHouseAsLanded(0, 1);
    refTableModule.setHouseAsLanded(2, 0);
    var moveNumber = refTableModule.getMoveNumber();
    deepEqual(moveNumber, '03', 'moveNumber with leading zero');
});

test('should show moveNumber without leading zero if greater than 9', 1, function () {
    createBoard(12, false);
    refTableModule.setHouseAsLanded(1, 0);
    refTableModule.setHouseAsLanded(0, 2);
    refTableModule.setHouseAsLanded(1, 4);
    refTableModule.setHouseAsLanded(0, 6);
    refTableModule.setHouseAsLanded(2, 5);
    refTableModule.setHouseAsLanded(0, 4);
    refTableModule.setHouseAsLanded(1, 2);
    refTableModule.setHouseAsLanded(2, 0);
    refTableModule.setHouseAsLanded(4, 1);
    refTableModule.setHouseAsLanded(2, 2);
    refTableModule.setHouseAsLanded(0, 3);
    var moveNumber = refTableModule.getMoveNumber();
    deepEqual(moveNumber, 11, 'moveNumber without leading zero');
});

test('should return correct number of validDivs', 1, function () {
    createBoard(5, false);
    refTableModule.setHouseAsLanded(2, 2);
    refTableModule.setHouseAsLanded(0, 3);
    refTableModule.setHouseAsLanded(1, 5);
    var validDivs = refTableModule.getValidDivs(1, 5);
    equal(validDivs.length, 2, 'correct number of validDivs');
});