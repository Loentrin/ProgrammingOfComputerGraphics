tempSegment = new Segment(0,0,0,0)
windRect = new Polygon([-50,-50,50,50],[-50,50,50,-50])
windPoly = new Polygon([10,20,30,40,0],[80,70,60,40,30])
tempSegment.ignoreClip = true

segments.push(new Segment(50, 50, 25, 25))
segments.push(new Segment(-50, 50, -25, 25))
segments.push(new Segment(50, -50, 25, -25))
segments.push(new Segment(-50, -50, -25, -25))
segments.push(new Segment(0, -50, 0, -25))
segments.push(new Segment(-50, 0, -25, 0))
segments.push(new Segment(0, 50, 0, 25))
segments.push(new Segment(50, 0, 25, 0))
segments.push(new Segment(-50, 50, 50, 50))
segments.push(new Segment(-50, -50, 50, -50))
segments.push(new Segment(50, 50, 50, -50))
segments.push(new Segment(-50, 50, -50, -50))
segments.push(new Segment(50, -50, 25, -25))

for(var i = 0; i < 100; i++){
	segments.push(new Segment((Math.random()-0.5)*canvData.size*2, (Math.random()-0.5)*canvData.size*2,(Math.random()-0.5)*canvData.size*2, (Math.random()-0.5)*canvData.size*2))
}

clipAll()
drawCanv()