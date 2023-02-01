const Three = require('three');
const GLTFLoader = require('three/examples/jsm/loaders/GLTFLoader');
const dxf = require('dxf-writer');

// Load the GLB file
const loader = new GLTFLoader();
loader.load('model.glb', function(gltf) {
  const scene = gltf.scene;
  // Extract data from the GLB file
  const objects = [];
  scene.traverse(function(child) {
    if (child.type === 'Mesh') {
      objects.push(child);
    }
  });
  
  // Convert the data to DXF format
  const dxfData = dxf.create('Acad2013');
  objects.forEach(function(object) {
    const vertices = object.geometry.vertices;
    const faces = object.geometry.faces;
    // Add vertices to the DXF file
    vertices.forEach(function(vertex) {
      dxfData.point(vertex.x, vertex.y, vertex.z);
    });
    // Add faces to the DXF file
    faces.forEach(function(face) {
      const a = face.a;
      const b = face.b;
      const c = face.c;
      dxfData.triangle(vertices[a], vertices[b], vertices[c]);
    });
  });
  // Write the DXF file
  dxfData.save('model.dxf');
});
