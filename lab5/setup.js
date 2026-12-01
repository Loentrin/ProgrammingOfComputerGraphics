var canvas = document.getElementById("canvas")
var ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight
var segments = []
var windRect, windPoly, tempSegment


var canvData = {
	active: 0,
	size: 1000,
	zoom: 5,
	dx: -canvas.width/2,
	dy: -canvas.height/2,
	showUnclipped: 1,
	adding: 0,
	buildingPoly:0,
	windowType:0,
	squareWindowType:0,
	moveWindow:0,
	resizeWindow:0,
	lineX: 0,
	lineY: 0,
	multiplications: [0,0,0],
	divisions: [0,0,0],
}

var mouse = {
	x:0,
	y:0,
	prevX:0,
	prevY:0,
	worldX:0,
	worldY:0,
	clickStartX:0,
	clickStartY:0,
	down: false,
}