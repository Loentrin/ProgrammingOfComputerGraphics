function displayGrid(){
	var gridScale = 1
	var p = 25
	while(canvData.zoom < p){
		p /= 10
		gridScale *= 10
	}

	ctx.strokeStyle = "gray"
	var limit1 = Math.min(canvData.size*2, Math.max(1, Math.floor(canvData.dx/canvData.zoom+canvData.size+1)))
	var limit2 = Math.min(canvData.size*2, Math.max(1, Math.floor((canvas.width+canvData.dx)/canvData.zoom+canvData.size+1)))

	for(var i = limit1; i <= limit2; i++){
		if((i-1)%gridScale != 0){
			continue;
		}
		ctx.beginPath()
		ctx.moveTo((-canvData.size+i-1)*canvData.zoom-canvData.dx, -canvData.size*canvData.zoom-canvData.dy)
		ctx.lineTo((-canvData.size+i-1)*canvData.zoom-canvData.dx, canvData.size*canvData.zoom-canvData.dy)
		ctx.stroke()
		if((i-1)%gridScale == 0){
			i += gridScale-1
		}
	}

	limit1 = Math.min(canvData.size*2, Math.max(1, Math.floor(canvData.dy/canvData.zoom+canvData.size+1)))
	limit2 = Math.min(canvData.size*2, Math.max(1, Math.floor((canvas.height+canvData.dy)/canvData.zoom+canvData.size+1)))

	for(var i = limit1; i <= limit2; i++){
		if((i-1)%gridScale != 0){
			continue;
		}
		ctx.beginPath()
		ctx.moveTo(-canvData.size*canvData.zoom-canvData.dx, (-canvData.size+i-1)*canvData.zoom-canvData.dy)
		ctx.lineTo(canvData.size*canvData.zoom-canvData.dx, (-canvData.size+i-1)*canvData.zoom-canvData.dy)
		ctx.stroke()
		if((i-1)%gridScale == 0){
			i += gridScale-1
		}
	}

	ctx.strokeStyle = "orange"
	var axisLines = [0*canvData.zoom-canvData.dx, -canvData.size*canvData.zoom-canvData.dy, 0*canvData.zoom-canvData.dx, canvData.size*canvData.zoom-canvData.dy, -canvData.size*canvData.zoom-canvData.dx, 0*canvData.zoom-canvData.dy, canvData.size*canvData.zoom-canvData.dx, 0*canvData.zoom-canvData.dy]

	for(var i = 0; i < axisLines.length; i++){
		if(axisLines[i] < 5) axisLines[i] = 5
		if(i%2 == 0 && axisLines[i] > canvas.width-20) axisLines[i] = canvas.width-20
		if(i%2 == 1 && axisLines[i] > canvas.height-20) axisLines[i] = canvas.height-20
	}

	var boxLines = [-canvData.size*canvData.zoom-canvData.dx, -canvData.size*canvData.zoom-canvData.dy, -canvData.size*canvData.zoom-canvData.dx, canvData.size*canvData.zoom-canvData.dy, canvData.size*canvData.zoom-canvData.dx, canvData.size*canvData.zoom-canvData.dy, canvData.size*canvData.zoom-canvData.dx, -canvData.size*canvData.zoom-canvData.dy]

	ctx.beginPath()
	ctx.moveTo(axisLines[0], axisLines[1])
	ctx.lineTo(axisLines[2], axisLines[3])
	ctx.moveTo(axisLines[4], axisLines[5])
	ctx.lineTo(axisLines[6], axisLines[7])
	ctx.stroke()

	ctx.beginPath()
	ctx.moveTo(boxLines[0], boxLines[1])
	ctx.lineTo(boxLines[2], boxLines[3])
	ctx.lineTo(boxLines[4], boxLines[5])
	ctx.lineTo(boxLines[6], boxLines[7])
	ctx.closePath()
	ctx.stroke()

	ctx.font = `10px sans-serif`
	ctx.strokeStyle = "gray"
	limit1 = Math.min(canvData.size*2, Math.max(1, Math.floor(canvData.dx/canvData.zoom+canvData.size+1)))
	limit2 = Math.min(canvData.size*2, Math.max(1, Math.floor((canvas.width+canvData.dx)/canvData.zoom+canvData.size+1)))

	for(var i = limit1; i <= limit2+1; i++){
		if((i-1)%gridScale != 0){
			continue;
		}
		ctx.fillText(-canvData.size+i-1, (-canvData.size+i-1)*canvData.zoom-canvData.dx, axisLines[5]+10)
		if((i-1)%gridScale == 0){
			i += gridScale-1
		}
	}

	limit1 = Math.min(canvData.size*2, Math.max(1, Math.floor(canvData.dy/canvData.zoom+canvData.size+1)))
	limit2 = Math.min(canvData.size*2, Math.max(1, Math.floor((canvas.height+canvData.dy)/canvData.zoom+canvData.size+1)))

	for(var i = limit1; i <= limit2+1; i++){
		if((i-1)%gridScale != 0){
			continue;
		}
		ctx.fillText(-canvData.size+i-1, axisLines[0]+5, (-canvData.size+i-1)*canvData.zoom-canvData.dy)
		if((i-1)%gridScale == 0){
			i += gridScale-1
		}
	}
}

function drawCanv(){
	ctx.clearRect(0, 0, canvas.width, canvas.height)
	ctx.fillStyle = "white"
	ctx.font = "15px serif"
	ctx.lineWidth = 1

	displayGrid()

	ctx.lineWidth = 3

	ctx.fillStyle = "red"
	ctx.strokeStyle = "red"

	if(canvData.windowType == 0){
		windRect.draw()
	}
	else{
		windPoly.draw()
	}

	ctx.strokeStyle = "white"
	
	for(var i = 0; i < segments.length; i++){
		segments[i].draw()
	}

	if(canvData.adding == 2){
		tempSegment.draw()
	}

	ctx.fillStyle = "black"
	ctx.strokeStyle = "white"
	ctx.lineWidth = 1
	ctx.fillRect(canvas.width-200, 0, canvas.width, 290)
	ctx.strokeRect(canvas.width-200, -5, canvas.width+5, 290)
	ctx.fillStyle = "white"
	canvData.lineX = canvas.width-190
	canvData.lineY = 20
	ctx.font = "12px sans-serif"
	ctx.fillText(`Отрезков: ${segments.length}`, canvData.lineX, canvData.lineY)
	canvData.lineY += 25

	if(canvData.windowType == 0){
		if(canvData.squareWindowType == 0){
			ctx.fillText("Алгоритм Сазерленда-Коэна", canvData.lineX, canvData.lineY)
			canvData.lineY += 15
			ctx.fillText(`Умножений: ${canvData.multiplications[0]} `, canvData.lineX, canvData.lineY)
			canvData.lineY += 15
			ctx.fillText(`Делений: ${canvData.divisions[0]} `, canvData.lineX, canvData.lineY)
			canvData.lineY += 15
		}
		else{
			ctx.fillText("Алгоритм Лианга-Барски", canvData.lineX, canvData.lineY)
			canvData.lineY += 15
			ctx.fillText(`Умножений: ${canvData.multiplications[1]} `, canvData.lineX, canvData.lineY)
			canvData.lineY += 15
			ctx.fillText(`Делений: ${canvData.divisions[1]} `, canvData.lineX, canvData.lineY)
			canvData.lineY += 15
		}
	}
	else{
		ctx.fillText("Алгоритм Кируса-Бека", canvData.lineX, canvData.lineY)
		canvData.lineY += 15
		ctx.fillText(`Умножений: ${canvData.multiplications[2]} `, canvData.lineX, canvData.lineY)
		canvData.lineY += 15
		ctx.fillText(`Делений: ${canvData.divisions[2]} `, canvData.lineX, canvData.lineY)
		canvData.lineY += 15
	}

	if(canvData.moveWindow){
		ctx.fillText("Режим перемещения окна", canvData.lineX, canvData.lineY)
		canvData.lineY += 15
	}
	else if(canvData.resizeWindow){
		ctx.fillText("Режим масштабирования окна", canvData.lineX, canvData.lineY)
		canvData.lineY += 15
	}
	else if(canvData.adding > 0){
		ctx.fillText("Режим добавления отрезка", canvData.lineX, canvData.lineY)
		canvData.lineY += 15
	}
	else if(canvData.buildingPoly){
		ctx.fillText("Режим построения полигона", canvData.lineX, canvData.lineY)
		canvData.lineY += 15
	}

	canvData.lineY = 120
	ctx.fillText("1, 2, 3 - выбрать алгоритм", canvData.lineX, canvData.lineY)
	canvData.lineY += 15
	ctx.fillText("A - добавить отрезок", canvData.lineX, canvData.lineY)
	canvData.lineY += 15
	ctx.fillText("M - перемещение окна", canvData.lineX, canvData.lineY)
	canvData.lineY += 15
	ctx.fillText("R - масштабирование окна", canvData.lineX, canvData.lineY)
	canvData.lineY += 15
	ctx.fillText("S - показать/спрятать", canvData.lineX, canvData.lineY)
	canvData.lineY += 15
	ctx.fillText("отсечённые части отрезков", canvData.lineX, canvData.lineY)
	canvData.lineY += 15
	ctx.fillText("V - построить полигон окна", canvData.lineX, canvData.lineY)
	canvData.lineY += 15
	ctx.fillText("C - удалить все отрезки", canvData.lineX, canvData.lineY)
	canvData.lineY += 15
	ctx.fillText("N - новый случайный отрезок", canvData.lineX, canvData.lineY)
	canvData.lineY += 15
	ctx.fillText("H - создать N отрезков", canvData.lineX, canvData.lineY)
	canvData.lineY += 15
	ctx.fillText("F - изменить размер поля", canvData.lineX, canvData.lineY)
	canvData.lineY += 15
}