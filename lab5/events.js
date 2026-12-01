document.addEventListener('mousedown', function(e){
	if(!canvData.active) return
	mouse.down = true
	mouse.clickStartX = mouse.x
	mouse.clickStartY = mouse.y
	if(canvData.buildingPoly){
		windPoly.x.push(mouse.worldX)
		windPoly.y.push(mouse.worldY)
		windPoly.verts++
		if(!windPoly.isConvex()){
			windPoly.x.pop()
			windPoly.y.pop()
			windPoly.verts--
		}
		windPoly.fixPoly()
		clipAll()
	}
	drawCanv()
})


document.addEventListener('mouseup', function(e){
	mouse.down = false
	if(canvData.active == 0) return
	if(Math.abs(mouse.clickStartX-mouse.x) < 5 && Math.abs(mouse.clickStartY-mouse.y) < 5){
		if(canvData.adding == 2){
			canvData.adding = 0
			segments.push(new Segment(tempSegment.x1, tempSegment.y1, tempSegment.x2, tempSegment.y2))
			clipAll()
		}
		else if(canvData.adding == 1){
			canvData.adding = 2
			tempSegment.x1 = mouse.worldX
			tempSegment.y1 = mouse.worldY
			tempSegment.x2 = mouse.worldX
			tempSegment.y2 = mouse.worldY
		}
		drawCanv()
	}
})

document.addEventListener('mousemove', function(e){
	if(!canvData.active) return
	mouse.prevX = mouse.x
	mouse.prevY = mouse.y
	mouse.x = e.x - canvas.getBoundingClientRect().left
	mouse.y = e.y - canvas.getBoundingClientRect().top
	mouse.worldX = (mouse.x + canvData.dx)/canvData.zoom
	mouse.worldY = (mouse.y + canvData.dy)/canvData.zoom
	if(mouse.down){
		if(canvData.moveWindow){
			if(canvData.windowType == 0){
				for(var i = 0; i < windRect.verts; i++){
					windRect.x[i] -= (mouse.prevX-mouse.x)/canvData.zoom
					windRect.y[i] -= (mouse.prevY-mouse.y)/canvData.zoom
				}
			}
			else{
				for(var i = 0; i < windPoly.verts; i++){
					windPoly.x[i] -= (mouse.prevX-mouse.x)/canvData.zoom
					windPoly.y[i] -= (mouse.prevY-mouse.y)/canvData.zoom
				}
			}
			clipAll()
		}
		else if(canvData.resizeWindow){
			if(canvData.windowType == 0){
				windRect.x[0] += (mouse.prevX-mouse.x)/canvData.zoom
				windRect.x[1] += (mouse.prevX-mouse.x)/canvData.zoom
				windRect.x[2] -= (mouse.prevX-mouse.x)/canvData.zoom
				windRect.x[3] -= (mouse.prevX-mouse.x)/canvData.zoom

				windRect.y[0] -= (mouse.prevY-mouse.y)/canvData.zoom
				windRect.y[1] += (mouse.prevY-mouse.y)/canvData.zoom
				windRect.y[2] += (mouse.prevY-mouse.y)/canvData.zoom
				windRect.y[3] -= (mouse.prevY-mouse.y)/canvData.zoom

				if(windRect.x[2]-windRect.x[0] < 1){
					var cx = (windRect.x[2]+windRect.x[0])/2
					windRect.x[0] = cx-0.5
					windRect.x[1] = cx-0.5
					windRect.x[2] = cx+0.5
					windRect.x[3] = cx+0.5
				}

				if(windRect.y[2]-windRect.y[0] < 1){
					var cy = (windRect.y[2]+windRect.y[0])/2
					windRect.y[0] = cy-0.5
					windRect.y[1] = cy+0.5
					windRect.y[2] = cy+0.5
					windRect.y[3] = cy-0.5
				}
			}
			else{
				var center = [0, 0]
				var maxVals = [0, 0]
				for(var i = 0; i < windPoly.verts; i++){
					center[0] += windPoly.x[i]
					center[1] += windPoly.y[i]
				}
				center[0] /= windPoly.verts
				center[1] /= windPoly.verts

				for(var i = 0; i < windPoly.verts; i++){
					if(Math.abs(windPoly.x[i])-center[0] > maxVals[0]){
						maxVals[0] = Math.abs(windPoly.x[i])-center[0]
					}
					if(Math.abs(windPoly.y[i])-center[1] > maxVals[1]){
						maxVals[1] = Math.abs(windPoly.y[i])-center[1]
					}
				}
				var rad = Math.sqrt(((mouse.worldX-center[0])/canvData.zoom)**2 + ((mouse.worldY-center[1])/canvData.zoom)**2)*canvData.zoom
				rad /= Math.max(...maxVals)

				if(!(rad < 1 && Math.min(...maxVals)*rad < 1)){
					for(var i = 0; i < windPoly.verts; i++){
						windPoly.x[i] = (windPoly.x[i]-center[0])*rad+center[0]
						windPoly.y[i] = (windPoly.y[i]-center[1])*rad+center[1]
					}
				}
			}
			clipAll()
		}
		else{
			canvData.dx += (mouse.prevX-mouse.x)
			canvData.dy += (mouse.prevY-mouse.y)
		}
		drawCanv()
	}

	if(canvData.adding == 2){
		tempSegment.x2 = mouse.worldX
		tempSegment.y2 = mouse.worldY
		drawCanv()
	}
	
})

document.addEventListener('wheel', function(e){
	if(!canvData.active) return
	var sc = 0.9
	if(e.deltaY > 0){
		canvData.zoom *= sc
	}
	else{
		canvData.zoom /= sc
	}
	drawCanv()
})

document.addEventListener('keydown', function(e){
	if(e.key == "a"){
		canvData.adding = 1
		canvData.moveWindow = 0
		canvData.resizeWindow = 0
		canvData.buildingPoly = 0
		drawCanv()
	}
	if(e.key == "m"){
		canvData.moveWindow = 1-canvData.moveWindow
		canvData.resizeWindow = 0
		canvData.adding = 0
		canvData.buildingPoly = 0
		drawCanv()
	}
	if(e.key == "r"){
		canvData.moveWindow = 0
		canvData.resizeWindow = 1-canvData.resizeWindow
		canvData.adding = 0
		canvData.buildingPoly = 0
		drawCanv()
	}
	if(e.key == "s"){
		canvData.showUnclipped = 1-canvData.showUnclipped
		drawCanv()
	}
	if(e.key == "1"){
		canvData.windowType = 0
		canvData.squareWindowType = 0
		canvData.adding = 0
		canvData.buildingPoly = 0
		clipAll()
		drawCanv()
	}
	if(e.key == "2"){
		canvData.windowType = 0
		canvData.squareWindowType = 1
		canvData.adding = 0
		canvData.buildingPoly = 0
		clipAll()
		drawCanv()
	}
	if(e.key == "3"){
		canvData.windowType = 1
		canvData.squareWindowType = 0
		canvData.adding = 0
		canvData.buildingPoly = 0
		clipAll()
		drawCanv()
	}
	if(e.key == "v"){
		canvData.moveWindow = 0
		canvData.resizeWindow = 0
		canvData.adding = 0
		if(canvData.buildingPoly == 0){
			canvData.buildingPoly = 1
			windPoly.x = []
			windPoly.y = []
			canvData.windowType = 1
			canvData.squareWindowType = 0
		}
		else{
			canvData.buildingPoly = 0
		}
		clipAll()
		drawCanv()
	}
	if(e.key == "c"){
		segments = []
		clipAll()
		drawCanv()
	}
	if(e.key == "n"){
		segments.push(new Segment((Math.random()-0.5)*canvData.size*2, (Math.random()-0.5)*canvData.size*2,(Math.random()-0.5)*canvData.size*2, (Math.random()-0.5)*canvData.size*2))
		clipAll()
		drawCanv()
	}

	if(e.key == "h"){
		var sn = Number(prompt("Введите количество отрезков: "))
		if(isNaN(sn)) return
		if(sn < 0) return
		if(!Number.isFinite(sn)) return
			segments = []
		for(var i = 0; i < sn; i++){
			segments.push(new Segment((Math.random()-0.5)*canvData.size*2, (Math.random()-0.5)*canvData.size*2,(Math.random()-0.5)*canvData.size*2, (Math.random()-0.5)*canvData.size*2))
		}
		clipAll()
		drawCanv()
	}

	if(e.key == "f"){
		var fs = Number(prompt("Введите размер поля: "))
		if(isNaN(fs)) return
		if(fs <= 0) return
		if(!Number.isFinite(fs)) return
		canvData.size = fs
		drawCanv()
	}
})

document.addEventListener('keyup', function(e){
	
})

canvas.addEventListener("mouseenter", function(event){
	canvData.active = 1
})

canvas.addEventListener("mouseleave", function(event){
	canvData.active = 0
})