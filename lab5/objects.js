class Segment{
	constructor(x1, y1, x2, y2){
		this.x1 = x1
		this.y1 = y1
		this.x2 = x2
		this.y2 = y2
		this.clip = []
		this.ignoreClip = false
	}

	draw(){
		if(this.ignoreClip){
			ctx.strokeStyle = "white"
			ctx.beginPath()
			ctx.moveTo(this.x1*canvData.zoom-canvData.dx, this.y1*canvData.zoom-canvData.dy)
			ctx.lineTo(this.x2*canvData.zoom-canvData.dx, this.y2*canvData.zoom-canvData.dy)
			ctx.stroke()
			return
		}

		if(this.clip.length > 0){
			if(canvData.showUnclipped){
				ctx.globalAlpha = 1
				ctx.strokeStyle = "black"
				ctx.beginPath()
				ctx.moveTo(this.x1*canvData.zoom-canvData.dx, this.y1*canvData.zoom-canvData.dy)
				ctx.lineTo(this.x2*canvData.zoom-canvData.dx, this.y2*canvData.zoom-canvData.dy)
				ctx.stroke()
				ctx.globalAlpha = 0.2
				ctx.strokeStyle = "white"
				ctx.beginPath()
				ctx.moveTo(this.x1*canvData.zoom-canvData.dx, this.y1*canvData.zoom-canvData.dy)
				ctx.lineTo(this.x2*canvData.zoom-canvData.dx, this.y2*canvData.zoom-canvData.dy)
				ctx.stroke()
			}
			ctx.globalAlpha = 1
			ctx.beginPath()
			ctx.moveTo(this.clip[0][0]*canvData.zoom-canvData.dx, this.clip[0][1]*canvData.zoom-canvData.dy)
			ctx.lineTo(this.clip[1][0]*canvData.zoom-canvData.dx, this.clip[1][1]*canvData.zoom-canvData.dy)
			ctx.stroke()
			
		}
		else if(canvData.showUnclipped){
			ctx.globalAlpha = 1
			ctx.strokeStyle = "black"
			ctx.beginPath()
			ctx.moveTo(this.x1*canvData.zoom-canvData.dx, this.y1*canvData.zoom-canvData.dy)
			ctx.lineTo(this.x2*canvData.zoom-canvData.dx, this.y2*canvData.zoom-canvData.dy)
			ctx.stroke()
			ctx.globalAlpha = 0.2
			ctx.strokeStyle = "white"
			ctx.beginPath()
			ctx.moveTo(this.x1*canvData.zoom-canvData.dx, this.y1*canvData.zoom-canvData.dy)
			ctx.lineTo(this.x2*canvData.zoom-canvData.dx, this.y2*canvData.zoom-canvData.dy)
			ctx.stroke()
			ctx.globalAlpha = 1
		}
	}
}

class Polygon{
	constructor(x=[], y=[]){
		this.x = x
		this.y = y
		this.t = []
		this.verts = x.length
		this.fixPoly()
	}

	draw(){
		ctx.beginPath()
		ctx.moveTo(this.x[0]*canvData.zoom-canvData.dx, this.y[0]*canvData.zoom-canvData.dy)
		for(var i = 0; i < this.verts; i++){
			ctx.lineTo(this.x[i]*canvData.zoom-canvData.dx, this.y[i]*canvData.zoom-canvData.dy)
		}
		ctx.closePath()
		ctx.stroke()
		ctx.globalAlpha = 0.4
		ctx.fill()
		ctx.globalAlpha = 1
	}

	isConvex(){
		for(var i = 0; i < this.verts-2; i++){
			if((this.x[i+1]-this.x[i])*(this.y[i+2]-this.y[i+1]) - (this.x[i+2]-this.x[i+1])*(this.y[i+1]-this.y[i]) < 0) return false;
		}
		if((this.x[this.verts-1]-this.x[this.verts-2])*(this.y[0]-this.y[this.verts-1]) - (this.x[0]-this.x[this.verts-1])*(this.y[this.verts-1]-this.y[this.verts-2]) < 0) return false;
		if((this.x[0]-this.x[this.verts-1])*(this.y[1]-this.y[0]) - (this.x[1]-this.x[0])*(this.y[0]-this.y[this.verts-1]) < 0) return false;
		return true;
	}

	fixPoly(){
		this.t = []
		for(var i = 0; i < this.x.length; i++){
			this.t.push([this.x[i],this.y[i]])
		}

		this.x = []
		this.y = []

		this.t.sort(function(a, b){
			return a[0]*b[1]-a[1]*b[0] < 0
		})

		this.verts = 0

		for(var i = 0; i < this.t.length; i++){
			this.x.push(this.t[i][0])
			this.y.push(this.t[i][1])
			this.verts++
		}
	}
}