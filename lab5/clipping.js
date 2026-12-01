function lessThan(a, b){
	if(a-b < -1e-7) return 1;
	return 0;
}

function greaterThan(a, b){
	if(b-a < -1e-7) return 1;
	return 0;
}

function equalTo(a, b){
	if(Math.abs(a-b) < 1e-7) return 1;
	return 0;
}

function clipAll(){
	if(canvData.windowType == 0){
		var bounds = [Math.min(...windRect.x), Math.min(...windRect.y), Math.max(...windRect.x), Math.max(...windRect.y)]
		if(canvData.squareWindowType == 0){
			canvData.multiplications[0] = 0
			canvData.divisions[0] = 0
			for(var i = 0; i < segments.length; i++){
				segments[i].clip = sutherlandKohen(bounds[0],bounds[1],bounds[2],bounds[3],segments[i].x1,segments[i].y1,segments[i].x2,segments[i].y2)
			}
		}
		else{
			canvData.multiplications[1] = 0
			canvData.divisions[1] = 0
			for(var i = 0; i < segments.length; i++){
				segments[i].clip = liangBarsky(bounds[0],bounds[1],bounds[2],bounds[3],segments[i].x1,segments[i].y1,segments[i].x2,segments[i].y2)
			}
		}
	}
	else{
		canvData.multiplications[2] = 0
		canvData.divisions[2] = 0
		for(var i = 0; i < segments.length; i++){
			segments[i].clip = cyrusBeck([windPoly.x, windPoly.y],segments[i].x1,segments[i].y1,segments[i].x2,segments[i].y2)
		}
	}
}

function sutherlandKohen(xmin, ymin, xmax, ymax, x1, y1, x2, y2){
	var bits1, bits2, bits3, x, y
	for(var lim = 0; lim < 10; lim++){
		bits1 = 0
		bits1 += lessThan(x1, xmin)
		bits1 += greaterThan(x1, xmax) << 1
		bits1 += lessThan(y1, ymin) << 2
		bits1 += greaterThan(y1, ymax) << 3

		bits2 = 0
		bits2 += lessThan(x2, xmin)
		bits2 += greaterThan(x2, xmax) << 1
		bits2 += lessThan(y2, ymin) << 2
		bits2 += greaterThan(y2, ymax) << 3

		if((bits1|bits2) == 0){
			return [[x1,y1],[x2,y2]]
		}
		if((bits1&bits2)){
			return []
		}

		bits3 = bits1 > bits2 ? bits1 : bits2

		if(bits3 & 8){
			x = x1+(x2-x1)*(ymax-y1)/(y2-y1)
			y = ymax
			canvData.multiplications[0]++
			canvData.divisions[0]++
		}
		else if(bits3 & 4){
			x = x1+(x2-x1)*(ymin-y1)/(y2-y1)
			y = ymin
			canvData.multiplications[0]++
			canvData.divisions[0]++
		}
		else if(bits3 & 2){
			y = y1+(y2-y1)*(xmax-x1)/(x2-x1)
			x = xmax
			canvData.multiplications[0]++
			canvData.divisions[0]++
		}
		else if(bits3 & 1){
			y = y1+(y2-y1)*(xmin-x1)/(x2-x1)
			x = xmin
			canvData.multiplications[0]++
			canvData.divisions[0]++
		}

		if(bits3 == bits1){
			x1 = x
			y1 = y
		}
		else{
			x2 = x
			y2 = y
		}
	}

	return [[x1,y1],[x2,y2]]
}

function liangBarsky(xmin, ymin, xmax, ymax, x1, y1, x2, y2){
	var p1 = x1-x2
	var p2 = x2-x1
	var p3 = y1-y2
	var p4 = y2-y1

	var q1 = x1-xmin
	var q2 = xmax-x1
	var q3 = y1-ymin
	var q4 = ymax-y1

	var r1, r2, r3, r4

	var par1 = [0]
	var par2 = [1]

	if ((equalTo(p1,0) && lessThan(q1,0)) || (equalTo(p2,0) && lessThan(q2,0)) || (equalTo(p3,0) && lessThan(q3,0)) || (equalTo(p4,0) && lessThan(q4,0))){
		return []
	}
	if(!equalTo(p1,0)){
		r1 = q1/p1
		r2 = q2/p2
		canvData.divisions[1] += 2
		if(lessThan(p1,0)){
			par1.push(r1)
			par2.push(r2)
		}
		else{
			par1.push(r2)
			par2.push(r1)
		}
	}
	if(!equalTo(p3,0)){
		r3 = q3/p3
		r4 = q4/p4
		canvData.divisions[1] += 2
		if(lessThan(p3,0)){
			par1.push(r3)
			par2.push(r4)
		}
		else{
			par1.push(r4)
			par2.push(r3)
		}
	}

	var u1 = Math.max(Math.max(...par1), 0)
	var u2 = Math.min(Math.min(...par2), 1)

	if(greaterThan(u1,u2)){
		return []
	}

	canvData.multiplications[1] += 4
	return[[x1+(x2-x1)*u1, y1+(y2-y1)*u1],[x1+(x2-x1)*u2, y1+(y2-y1)*u2]]
}

function cyrusBeck(poly, x1, y1, x2, y2){
	var normals = []
	for(var i = 0; i < poly[0].length-1; i++){
		normals.push([poly[1][i]-poly[1][i+1], poly[0][i+1]-poly[0][i]])
	}
	normals.push([poly[1][poly[0].length-1]-poly[1][0], poly[0][0]-poly[0][poly[0].length-1]])

	var d = []
	for(var i = 0; i < poly[0].length; i++){
		d.push([poly[0][i]-x1, poly[1][i]-y1])
	}

	var a = []
	var b = []

	for(var i = 0; i < poly[0].length; i++){
		a.push(normals[i][0]*d[i][0]+normals[i][1]*d[i][1])
		b.push(normals[i][0]*(x2-x1)+normals[i][1]*(y2-y1))
		canvData.multiplications[2] += 4
	}

	var tVals = []
	var tEnter = []
	var tLeave = []

	for(var i = 0; i < poly[0].length; i++){
		if(greaterThan(b[i], 0)){
			tEnter.push(a[i]/b[i])
			canvData.divisions[2] += 1
		}
		else if(lessThan(b[i], 0)){
			tLeave.push(a[i]/b[i])
			canvData.divisions[2] += 1
		}
	}

	var u1 = Math.max(Math.max(...tEnter), 0)
	var u2 = Math.min(Math.min(...tLeave), 1)

	if(greaterThan(u1,u2)){
		return []
	}

	canvData.multiplications[2] += 4
	return[[x1+(x2-x1)*u1, y1+(y2-y1)*u1],[x1+(x2-x1)*u2, y1+(y2-y1)*u2]]
}