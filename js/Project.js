import * as THREE from 'three';
import { OrbitControls } from "https://unpkg.com/three@0.112/examples/jsm/controls/OrbitControls.js";
import { AxesHelper } from 'three';

//---------- draw the space truss ----//
// Scene setup
const scene = new THREE.Scene();
// const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 15;

const renderer = new THREE.WebGLRenderer({ antialias: true });
// renderer.setSize(100, 100);
var container = document.getElementById('three-container');
var width = container.clientWidth;
var height = container.clientHeight;

// Set renderer size to container size
renderer.setSize(width, width / 2);
// camera.aspect = width / height;
// document.body.appendChild(renderer.domElement);
document.getElementById("three-container").appendChild(renderer.domElement)
const axesHelper = new THREE.AxesHelper(20); // 5 is the length of the axes lines
scene.add(axesHelper);

const controls = new OrbitControls(camera, renderer.domElement); // Enable camera controls
// let nodes = [];
let members = [];
// Stats (optional)
// const stats = new Stats();
// document.body.appendChild(stats.dom);
function onWindowResize() {
  var container = document.getElementById('three-container');
  var width = container.clientWidth;
  camera.aspect = 20;

  // Set renderer size to container size
  renderer.setSize(width, width / 2);
}
window.addEventListener('resize', onWindowResize, false);

// Function to create a node with BufferGeometry
function createNode(x, y, z, isHinged = false, Fx = 0, Fy = 0, Fz = 0) {
  const geometry = new THREE.SphereGeometry(0.5); // Adjust geometry based on your preference
  const material = new THREE.MeshBasicMaterial({ color: 0x000000 });

  // Convert SphereGeometry to BufferGeometry using THREE.BufferGeometry.BufferAttribute
  const positions = geometry.attributes.position.array; // Access vertex positions
  const bufferGeometry = new THREE.BufferGeometry();
  bufferGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

  const mesh = new THREE.Mesh(bufferGeometry, material);
  //------- change user view plans ----//
  mesh.position.set(x, z, y);
  scene.add(mesh);

  if (isHinged) {
    const triangleGeometry = new THREE.ConeGeometry(0.5, 0.5, 4); // Triangle geometry with radius 0.2, height 0.3, and 3 sides
    triangleGeometry.rotateY(Math.PI); // Rotate the triangle to point in the opposite direction
    const triangleMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 }); // Red for hinged nodes
    const triangleMesh = new THREE.Mesh(triangleGeometry, triangleMaterial);
    triangleMesh.position.copy(mesh.position);
    triangleMesh.translateY(-0.25); // Adjust position as needed
    scene.add(triangleMesh);
  } else {
    if (Fx != 0) {
      const forceValue = Math.abs(Fx);

      if (Fx > 0) {
        // Create force arrow
        const forceDirection = new THREE.Vector3(1, 0, 0);
        createForceArrow({ mesh, isHinged }, forceDirection, forceValue);
      } else {
        // Create force arrow
        const forceDirection = new THREE.Vector3(-1, 0, 0);
        createForceArrow({ mesh, isHinged }, forceDirection, forceValue);
      }

    }
    if (Fy != 0) {
      const forceValue = Math.abs(Fy);

      if (Fy > 0) {
        // Create force arrow
        const forceDirection = new THREE.Vector3(0, 0, 1);
        createForceArrow({ mesh, isHinged }, forceDirection, forceValue);
      } else {
        // Create force arrow
        const forceDirection = new THREE.Vector3(0, 0, -1);
        createForceArrow({ mesh, isHinged }, forceDirection, forceValue);
      }

    }
    if (Fz != 0) {
      const forceValue = Math.abs(Fz);

      if (Fz > 0) {
        // Create force arrow
        const forceDirection = new THREE.Vector3(0, 1, 0);
        createForceArrow({ mesh, isHinged }, forceDirection, forceValue);
      } else {
        // Create force arrow
        const forceDirection = new THREE.Vector3(0, -1, 0);
        createForceArrow({ mesh, isHinged }, forceDirection, forceValue);
      }

    }
  }

  // if (isHinged) {
  //   const hingeGeometry = new THREE.CylinderGeometry(0.2, 0.2, 0.3, 32);
  //   hingeGeometry.rotateX(Math.PI / 2);
  //   const hingeMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 }); // Red for hinged nodes
  //   const hingeMesh = new THREE.Mesh(hingeGeometry, hingeMaterial);
  //   hingeMesh.position.copy(mesh.position);
  //   hingeMesh.translateY(0);
  //   scene.add(hingeMesh);
  // }
  return { mesh, isHinged };
}
// Function to create an arrow and text to indicate force
function createForceArrow(node, forceDirection, forceValue) {
  const length = 2; // Adjust length as needed
  const color = 0x00ffff; // blue arrow

  const arrowHelper = new THREE.ArrowHelper(forceDirection.clone().normalize(), node.mesh.position, length, color);
  scene.add(arrowHelper);

  const sprite = makeTextSprite(`Force: ${forceValue}`, { fontsize: 40 });
  const textOffset = -0.5; // Adjust this value to move the text closer or farther from the arrow
  const verticalOffset = -0.5; // Adjust this value to move the text up or down relative to the arrow
  sprite.position.copy(arrowHelper.position)
    .add(forceDirection.clone().normalize().multiplyScalar(length + textOffset))
    .add(new THREE.Vector3(0, verticalOffset, 0)); // Apply vertical offset  
  scene.add(sprite);
}

// Helper function to create text sprites
function makeTextSprite(message, parameters) {
  if (parameters === undefined) parameters = {};

  const fontface = parameters.hasOwnProperty('fontface') ? parameters['fontface'] : 'Arial';
  const fontsize = parameters.hasOwnProperty('fontsize') ? parameters['fontsize'] : 18;
  const borderThickness = parameters.hasOwnProperty('borderThickness') ? parameters['borderThickness'] : 4;
  const borderColor = parameters.hasOwnProperty('borderColor') ? parameters['borderColor'] : { r: 0, g: 0, b: 0, a: 1.0 };
  const backgroundColor = parameters.hasOwnProperty('backgroundColor') ? parameters['backgroundColor'] : { r: 255, g: 255, b: 255, a: 1.0 };

  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  context.font = fontsize + "px " + fontface;

  const metrics = context.measureText(message);
  const textWidth = metrics.width;

  context.fillStyle = "rgba(" + backgroundColor.r + "," + backgroundColor.g + "," + backgroundColor.b + "," + backgroundColor.a + ")";
  context.strokeStyle = "rgba(" + borderColor.r + "," + borderColor.g + "," + borderColor.b + "," + borderColor.a + ")";

  context.lineWidth = borderThickness;
  context.strokeRect(0, 0, textWidth + borderThickness, fontsize * 1.4 + borderThickness);
  context.fillRect(0, 0, textWidth + borderThickness, fontsize * 1.4 + borderThickness);

  context.fillStyle = "rgba(0, 0, 0, 1.0)";
  context.fillText(message, borderThickness, fontsize + borderThickness);

  const texture = new THREE.Texture(canvas);
  texture.needsUpdate = true;

  const spriteMaterial = new THREE.SpriteMaterial({ map: texture });
  const sprite = new THREE.Sprite(spriteMaterial);
  sprite.scale.set(2, 1, 1.0);

  return sprite;
}

const nodes = []; // Array to store created nodes
// nodes.push(createNode(0, 0, 0, true));
// nodes.push(createNode(2, 2, 4, false));
// nodes.push(createNode(4, 0, 0, true));
// nodes.push(createNode(4, 4, 0, true));

// Create force arrow
// const forceDirection = new THREE.Vector3(-1, 0, 0);
// const forceValue = 10;
// createForceArrow(nodes[1], forceDirection, forceValue);

// Function to create a member with BufferGeometry
function createMember(nodeId1Index, nodeId2Index) {

  // nodes.push(createNode(4, 5, 4,true));

  const node1 = nodes[nodeId1Index];
  const node2 = nodes[nodeId2Index];

  // Calculate the vector between the two nodes
  const direction = new THREE.Vector3().subVectors(node2.mesh.position, node1.mesh.position);
  const length = direction.length();

  // Create cylinder geometry
  const radius = 0.1; // Adjust as needed
  const geometry = new THREE.CylinderGeometry(radius, radius, length, 8); // 8 represents the number of segments, adjust as needed

  // Create material
  const material = new THREE.MeshBasicMaterial({ color: 0xcccccc });

  // Create mesh
  const cylinder = new THREE.Mesh(geometry, material);

  // Set position and rotation
  cylinder.position.copy(node1.mesh.position).add(direction.multiplyScalar(0.5));
  cylinder.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize());

  // Add to the scene
  scene.add(cylinder);
}
//----------------------------------------------------//
// function createMember(nodeId1Index, nodeId2Index) {
//   const nodes = []; // Array to store created nodes
//   nodes.push(createNode(0, 1, 0));
//   nodes.push(createNode(1, 2, 0, true));
//   nodes.push(createNode(1, 1, 0));

//   const node1 = nodes[nodeId1Index];
//   const node2 = nodes[nodeId2Index];

//   // ... rest of createMember code using node1.mesh and node2.mesh ...
//   const geometry = new THREE.BufferGeometry();
//   const vertices = new Float32Array([
//     node1.mesh.position.x, node1.mesh.position.y, node1.mesh.position.z,
//     node2.mesh.position.x, node2.mesh.position.y, node2.mesh.position.z
//   ]);
//   geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
//   const material = new THREE.LineBasicMaterial({ color: 0xcccccc, linewidth: 100 });
//   const line = new THREE.Line(geometry, material);
//   scene.add(line);
// }
// Example usage
//---------------------------------------------------//
// createMember(0, 1); // Connect first node (index 0) to second node (index 1)
// createMember(2, 1); // Connect first node to third node
// createMember(3, 1); // Connect second node to third node
// createMember(1, 2); // Connect second node to third node

// createMember(0, 3); // Connect second node to third node

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  controls.update(); // Update camera controls
  renderer.render(scene, camera);

  // Stats (optional)
  // stats.update();
}

animate();

$(document).ready(function () {
  var Mainindex = 0
  var Linkindex = 0
  function inputalert() {
    alert("Field Error");
  }
  //   function addJoint(index,x,y,z,forceX,forceY,forceZ,condition){
  //     $(".Joints").append( '<div class="joint'+index+' row"><div class="col-6">\n' +
  //     '                <div class="row">\n' +
  //     '                  <div class="col-12 mb-4 font-weight-bold text-center">\n' +
  //     '                    Joint '+index+' Coordinate\n' +
  //     '                  </div>\n' +
  //     '                  <div class="col-md-4 mb-3">\n' +
  //     '                    <input type="number" data-DFX'+index+'="1" id="X'+index+'"   class="form-control" id="exampleFormControlInput1" placeholder="X">\n' +
  //     '\n' +
  //     '                  </div>\n' +
  //     '                  <div class="col-md-4 mb-3">\n' +
  //     '                    <input type="number" data-DFY'+index+'="1" id="Y'+index+'" value="'+y+'" class="form-control" id="exampleFormControlInput1" placeholder="Y">\n' +
  //     '\n' +
  //     '                  </div>\n' +
  //     '                  <div class="col-md-4 mb-3">\n' +
  //     '                    <input type="number" data-DFZ'+index+'="1" id="Z'+index+'"  value="'+z+'" class="form-control" id="exampleFormControlInput1" placeholder="Z">\n' +
  //     '\n' +
  //     '                  </div>\n' +
  //     '                </div>\n' +
  //     '\n' +
  //     '              </div>\n' +
  //     '              <div class="col-6">\n' +
  //     '                <div class="row">\n' +
  //     '                  <div class="col-12 mb-4 d-flex justify-content-between font-weight-bold text-center">\n' +

  //     '                    Joint '+index+' Forces\n' +
  //     '<div class="form-check d-flex justify-content-center align-items-center form-check-inline">'+
  //   '<input class="form-check-input" type="checkbox" id="inlineCheckbox'+index+'" value="option1">'+
  //   '  <label class="form-check-label" for="inlineCheckbox'+index+'">Hinged</label>'+
  // '</div>'+
  //     '                  </div>\n' +
  //     '                  <div class="col-md-4 mb-3">\n' +
  //     '                    <input type="number" id="ForceX'+index+'"  class="form-control" value="'+forceX+'"  placeholder="Force in X Direction">\n' +
  //     '\n' +
  //     '                  </div>\n' +
  //     '                  <div class="col-md-4 mb-3">\n' +
  //     '                    <input type="number" id="ForceY'+index+'"  class="form-control" value="'+forceY+'" id="exampleFormControlInput1" placeholder="Force in Y Direction">\n' +
  //     '\n' +
  //     '                  </div>\n' +
  //     '                  <div class="col-md-4 mb-3">\n' +
  //     '                    <input type="number" id="ForceZ'+index+'"  class="form-control" value="'+forceZ+'" id="exampleFormControlInput1" placeholder=" Force in Z Direction">\n' +
  //     '\n' +
  //     '                  </div>\n' +
  //     '                </div>\n' +
  //     '              \n' +
  //     '              </div></div>')
  //   }
  // ---------- Joint Fuctions ----------//

  function addJoint(index, x, y, z, forceX, forceY, forceZ, condition) {
    var conditionText = condition === 1 ? "Hinged" : "Free";
    $(".Joints").append(
      '<div class="joint' + index + ' joint row text-center">' +
      '  <div class="col-md-4">' +
      '    <div class="row">' +
      '      <div class="col-12 mb-4 font-weight-bold text-center">' +
      '        Joint ' + index + ' Coordinate' +
      '      </div>' +
      '      <div class="col-4 border border-info mb-3" data-DFX' + index + '="1" id="X' + index + '" data-value="' + x + '">' +
      '        X: ' + x +
      '      </div>' +
      '      <div class="col-4 border border-info mb-3" data-DFY' + index + '="1" id="Y' + index + '" data-value="' + y + '">' +
      '        Y: ' + y +
      '      </div>' +
      '      <div class="col-4 border border-info mb-3" data-DFZ' + index + '="1" id="Z' + index + '" data-value="' + z + '">' +
      '        Z: ' + z +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="col-md-5 ">' +
      '    <div class="row mx-md-1">' +
      '      <div class="col-12 mb-4 d-flex justify-content-between font-weight-bold text-center">' +
      '       <p class="w-100 mb-0"> Joint ' + index + ' Forces </p>' +
      '      </div>' +
      '      <div class="col-4 border border-info mb-3" data-condition="' + condition + '" id="ForceX' + index + '" data-value="' + forceX + '">' +
      '        Fx: ' + forceX +
      '      </div>' +
      '      <div class="col-4 border border-info mb-3" id="ForceY' + index + '" data-value="' + forceY + '">' +
      '        Fy: ' + forceY +
      '      </div>' +
      '      <div class="col-4 border border-info mb-3" id="ForceZ' + index + '" data-value="' + forceZ + '">' +
      '        Fz: ' + forceZ +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="col-md-3">' +
      '    <div class="row">' +
      '      <div class="col-12 mb-4 d-flex justify-content-between font-weight-bold text-center">' +
      '      <p class="w-100 mb-0">    Joint ' + index + ' Condition </p>' +
      '      </div>' +
      '      <div class="col-12 mb-4 p-0 d-flex justify-content-between font-weight-bold text-center">' +
      '        <div class="form-check d-flex justify-content-center w-100 align-items-center text-center form-check-inline">' +
      '          <label class="form-check-label border border-info w-100" id="inlineCheckbox' + index + '" data-value="' + (condition === 1 ? "1" : "0") + '" for="inlineCheckbox' + index + '">' + conditionText + '</label>' +
      '        </div>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  }

  // ---------------------------------//
  function removeJoint(index) {
    $(".joint" + index).remove()
    // for (var i = index; i <= 0; i--) {
    //   if (i * (i - 1) / 2 < Linkindex) {

    //     removeLink(i)
    //   }
    // }
    var linksToRemove = [];

    // Find links connected to the removed joint
    $(".Link").each(function (ind) {
      // var linkStart = parseInt();
      // var linkEnd = parseInt();
      // $(this).find("div[id^='MemberStart" + index + "']").remove()
      // $(this).find("div[id^='MemberEnd" + index + "']").remove()
      if ($(this).find("div[data-joint=" + index + "]").length > 0) {
        // var linkIndex = $(this).attr('class').match(/Link(\d+)/)[1]; // Extract link index from class
        linksToRemove.push(ind);
      }
    });
    // Remove the identified links
    linksToRemove.forEach(function (linkIndex) {
      removeLink(linkIndex);
    });
  }
  function linkExists(memberStart, memberEnd) {
    var exists = false;
    $(".Link").each(function (index) {
      var linkStart = parseInt($(this).find("[id^='MemberStart" + index + "']").attr('data-joint'));
      var linkEnd = parseInt($(this).find("[id^='MemberEnd" + index + "']").attr('data-joint'));
      if ((linkStart == memberStart && linkEnd == memberEnd) || (linkStart == memberEnd && linkEnd == memberStart)) {
        exists = true;
        return false; // Break the loop
      }

    });
    return exists;
  }
  function jointExists(X, Y, Z) {
    var exists = false;
    if ($(".joint").length > 0) {
      $(".joint").each(function (index) {
        var x = parseInt($("#X" + index + "").attr("data-value"))
        var y = parseInt($("#Y" + index + "").attr("data-value"))
        var z = parseInt($("#Z" + index + "").attr("data-value"))
        if (x == X && y == Y && z == Z) {
          exists = true;
          return false; // Break the loop
        }

      });
      return exists;
    }

  }
  function Checkindex(index) {
    if (index == 1) {
      $(".remove-Joint").addClass("Disabled")
      $(".remove-Link").addClass("Disabled")

    } else {
      $(".remove-Joint").removeClass("Disabled")
      $(".remove-Link").removeClass("Disabled")

    }
    if (index * (index - 1) / 2 <= Linkindex || index * (index - 1) / 2 == 0) {

      $(".add-Link").addClass("Disabled")
    } else {
      $(".add-Link").removeClass("Disabled")
    }
    if (Linkindex == 0) {
      $(".remove-Link").addClass("Disabled")
    } else {
      $(".remove-Link").removeClass("Disabled")
    }
  }
  function ToggleFixed(index) {
    if ($("#inlineCheckbox" + index).attr('data-value') == 1) {
      $("#X" + index + "").attr('data-DFX' + index, '0');
      $("#Y" + index + "").attr('data-DFY' + index, '0');
      $("#Z" + index + "").attr('data-DFZ' + index, '0');
      $("#ForceX" + index + "").attr('data-DFX', '0');
      $("#ForceY" + index + "").attr("Disabled", true);
      $("#ForceZ" + index + "").attr("Disabled", true);

    } else {

      $("#X" + index + "").attr('data-DFX' + index, '1');
      $("#Y" + index + "").attr('data-DFY' + index, '1');
      $("#Z" + index + "").attr('data-DFZ' + index, '1');
      $("#ForceX" + index + "").attr('data-DFX', '1');
      $("#ForceY" + index + "").attr("Disabled", false);
      $("#ForceZ" + index + "").attr("Disabled", false);
    }
  }
  function NewCheckbox(index) {
    $(document).on("change", "#inlineCheckbox" + index + "", function (e) {
      var CurrentID = $(this).attr("id")
      var CurrentIndex = CurrentID.slice(14)
    })
    ToggleFixed(index)

  }


  //------------ Link Functions ----------//
  // function addLink(index) {
  //   $(".Links").append('<div class="Link' + index + ' row"><div class="col-6">\n' +
  //     '                <div class="row">\n' +
  //     '                  <div class="col-12 mb-4 font-weight-bold text-center">\n' +
  //     '                    Member ' + index + ' between \n' +
  //     '                  </div>\n' +

  //     '                  <div class="col-md-6 mb-3">\n' +
  //     '                    <input type="number" id="MemberStart' + index + '"  class="form-control" id="exampleFormControlInput1" placeholder="Joint No.">\n' +
  //     '\n' +
  //     '                  </div>\n' +
  //     '                  <div class="col-md-6 mb-3">\n' +
  //     '                    <input type="number" id="MemberEnd' + index + '"  class="form-control" id="exampleFormControlInput1" placeholder="Joint No.">\n' +
  //     '\n' +
  //     '                  </div>\n' +
  //     '                </div>\n' +
  //     '\n' +
  //     '              </div>\n' +
  //     '              <div class="col-6">\n' +
  //     '                <div class="row">\n' +
  //     '                  <div class="col-12 mb-4 d-flex justify-content-center font-weight-bold text-center">\n' +

  //     '                    Member ' + index + ' properties\n' +
  //     '                  </div>\n' +
  //     '                  <div class="col-md-6 mb-3">\n' +
  //     '                   <input type="number" id="Area' + index + '"  class="form-control" placeholder="Member Area">\n' +
  //     '\n' +
  //     '                  </div>\n' +
  //     '                  <div class="col-md-6 mb-3">\n' +
  //     '                   <input type="number" id="ME' + index + '"  class="form-control" placeholder="Member modulus of elasticity">\n' +
  //     '\n' +
  //     '                  </div>\n' +
  //     '                </div>\n' +
  //     '              \n' +
  //     '              </div></div>')
  // }
  function addLink(index, memberStart, memberEnd, area, modulusOfElasticity) {
    $(".Links").append('<div class="Link Link' + index + ' row">' +
      '  <div class="col-6">' +
      '    <div class="row">' +
      '      <div class="col-12 d-flex  mb-4 font-weight-bold text-center">' +
      '        Member ' + index + ' between' +
      '      </div>' +
      '      <div class="col-md-6 border border-info text-center mb-3" data-joint="' + memberStart + '" id="MemberStart' + index + '">' +
      '        Joint No.: ' + memberStart +
      '      </div>' +
      '      <div class="col-md-6 border border-info text-center mb-3 " data-joint="' + memberEnd + '" id="MemberEnd' + index + '">' +
      '        Joint No.: ' + memberEnd +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="col-6">' +
      '    <div class="row">' +
      '      <div class="col-12 mb-4 d-flex justify-content-center font-weight-bold text-center">' +
      '        Member ' + index + ' properties' +
      '      </div>' +
      '      <div class="col-md-6 border border-info text-center mb-3" id="Area' + index + '" data-value="' + area + '">' +
      '        Member Area: ' + area +
      '      </div>' +
      '      <div class="col-md-6 border border-info text-center mb-3" id="ME' + index + '" data-value="' + modulusOfElasticity + '">' +
      '        Member modulus of elasticity: ' + modulusOfElasticity +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>')
  }
  function removeLink(index) {
    $(".Link" + index).remove()
    Linkindex = $(".Link").length - 1
  }
  //----------- Checking inputs function -------//
  function Checkinput() {
    var allFilled = true;

    $('div[type=number]').each(function () {

      if ($(this).val() === '' || isNaN($(this).val())) {
        allFilled = false;

        return false; // we've found an empty one, so stop iterating
      }
    });

    return allFilled;
  }
  function GenerateStifnessMatrices(membernumbers, Member) {
    var ALlMembersArray = []

    if (Checkinput()) {
      for (var links = 1; links <= membernumbers; links++) {
        var From = $("#MemberStart" + links + "").attr('data-joint')
        var To = parseInt($("#MemberEnd" + links + "").attr('data-joint'))
        if (From == To) {

          inputalert()
        } else {
          var StartJoint = { X: $("#X" + From + "").attr("data-value"), Y: $("#Y" + From + "").attr("data-value"), Z: $("#Z" + From + "").attr("data-value"), isFree: $("[data-DFX" + From + "]").attr("data-DFX" + From + "") }
          var EndJoint = { X: $("#X" + To + "").attr("data-value"), Y: $("#Y" + To + "").attr("data-value"), Z: $("#Z" + To + "").attr("data-value"), isFree: $("[data-DFX" + To + "]").attr("data-DFX" + To + "") }
          var Lenght = Math.sqrt(Math.pow(EndJoint.X - StartJoint.X, 2) + Math.pow(EndJoint.Y - StartJoint.Y, 2) + Math.pow(EndJoint.Z - StartJoint.Z, 2))
          var L11 = (EndJoint.X - StartJoint.X) / Lenght
          var L12 = (EndJoint.Y - StartJoint.Y) / Lenght
          var L13 = (EndJoint.Z - StartJoint.Z) / Lenght

          // eval(x)
          var StifnessMatrix = [];
          for (var i = 0; i <= 5; i++) {
            StifnessMatrix[i] = [];
            for (var j = 0; j <= 5; j++) {
              if (i == 0) {
                if (j < 3) {
                  var x = "L" + (i + 1) + "" + (j + 1)
                  StifnessMatrix[i][j] = L11 * eval(x) * StartJoint.isFree;
                } else {
                  var x = "L" + (i + 1) + "" + (j - 2)

                  StifnessMatrix[i][j] = -1 * L11 * eval(x) * StartJoint.isFree * EndJoint.isFree;
                }
              }
              if (i == 1) {
                if (j < 3) {
                  var x = "L" + (i) + "" + (j + 1)

                  StifnessMatrix[i][j] = L12 * eval(x) * StartJoint.isFree;
                } else {
                  var x = "L" + (i) + "" + (j - 2)

                  StifnessMatrix[i][j] = -1 * L12 * eval(x) * StartJoint.isFree * EndJoint.isFree;
                }
              }
              if (i == 2) {
                if (j < 3) {
                  var x = "L" + (i - 1) + "" + (j + 1)

                  StifnessMatrix[i][j] = L13 * eval(x) * StartJoint.isFree;
                } else {
                  var x = "L" + (i - 1) + "" + (j - 2)

                  StifnessMatrix[i][j] = -1 * L13 * eval(x) * StartJoint.isFree * EndJoint.isFree;
                }
              }
              if (i == 3) {
                if (j < 3) {
                  var x = "L" + (i - 2) + "" + (j + 1)

                  StifnessMatrix[i][j] = -1 * L11 * eval(x) * EndJoint.isFree * StartJoint.isFree;
                } else {
                  var x = "L" + (i - 2) + "" + (j - 2)

                  StifnessMatrix[i][j] = L11 * eval(x) * EndJoint.isFree;
                }
              }
              if (i == 4) {
                if (j < 3) {
                  var x = "L" + (i - 3) + "" + (j + 1)

                  StifnessMatrix[i][j] = -1 * L12 * eval(x) * EndJoint.isFree * StartJoint.isFree;
                } else {
                  var x = "L" + (i - 3) + "" + (j - 2)

                  StifnessMatrix[i][j] = L12 * eval(x) * EndJoint.isFree;
                }
              }
              if (i == 5) {
                if (j < 3) {
                  var x = "L" + (i - 4) + "" + (j + 1)

                  StifnessMatrix[i][j] = -1 * L13 * eval(x) * EndJoint.isFree * StartJoint.isFree;
                } else {
                  var x = "L" + (i - 4) + "" + (j - 2)

                  StifnessMatrix[i][j] = L13 * eval(x) * EndJoint.isFree;
                }
              }
            }
          }
          var Area = $("#Area" + links + "").attr("data-value")
          var ME = $("#ME" + links + "").attr("data-value")
          for (var i = 0; i <= 5; i++) {
            for (var j = 0; j <= 5; j++) {

              StifnessMatrix[i][j] = StifnessMatrix[i][j] * Area * ME / Lenght

            }
          }
          var StifnessMatrixDegreeofFreedom = [];
          for (var i = 0; i <= 5; i++) {
            StifnessMatrixDegreeofFreedom[i] = [];
            for (var j = 0; j <= 5; j++) {
              if (i == 0) {
                var origin = From * 3
                var dest = To * 3
                if (j < 3) {


                  StifnessMatrixDegreeofFreedom[i][j] = "U" + (origin - 3 + j + 1) + (origin - 2);
                } else {
                  var x = "L" + (i + 1) + "" + (j - 2)

                  StifnessMatrixDegreeofFreedom[i][j] = "U" + (dest - 3 + j - 2) + (origin - 2);
                }
              }
              if (i == 1) {
                if (j < 3) {
                  var x = "L" + (i) + "" + (j + 1)

                  StifnessMatrixDegreeofFreedom[i][j] = "U" + (origin - 3 + j + 1) + (origin - 1);
                } else {
                  var x = "L" + (i) + "" + (j - 2)

                  StifnessMatrixDegreeofFreedom[i][j] = "U" + (dest - 3 + j - 2) + (origin - 1);
                }
              }
              if (i == 2) {
                if (j < 3) {
                  var x = "L" + (i - 1) + "" + (j + 1)

                  StifnessMatrixDegreeofFreedom[i][j] = "U" + (origin - 3 + j + 1) + (origin);
                } else {
                  var x = "L" + (i - 1) + "" + (j - 2)

                  StifnessMatrixDegreeofFreedom[i][j] = "U" + (dest - 3 + j - 2) + (origin);
                }
              }
              if (i == 3) {
                if (j < 3) {
                  var x = "L" + (i - 2) + "" + (j + 1)

                  StifnessMatrixDegreeofFreedom[i][j] = "U" + (origin - 3 + j + 1) + (dest - 2);
                } else {
                  var x = "L" + (i - 2) + "" + (j - 2)

                  StifnessMatrixDegreeofFreedom[i][j] = "U" + (dest - 3 + j - 2) + (dest - 2);
                }
              }
              if (i == 4) {
                if (j < 3) {
                  var x = "L" + (i - 3) + "" + (j + 1)

                  StifnessMatrixDegreeofFreedom[i][j] = "U" + (origin - 3 + j + 1) + (dest - 1);
                } else {
                  var x = "L" + (i - 3) + "" + (j - 2)

                  StifnessMatrixDegreeofFreedom[i][j] = "U" + (dest - 3 + j - 2) + (dest - 1);
                }
              }
              if (i == 5) {
                if (j < 3) {
                  var x = "L" + (i - 4) + "" + (j + 1)

                  StifnessMatrixDegreeofFreedom[i][j] = "U" + (origin - 3 + j + 1) + (dest);
                } else {
                  var x = "L" + (i - 4) + "" + (j - 2)

                  StifnessMatrixDegreeofFreedom[i][j] = "U" + (dest - 3 + j - 2) + (dest);
                }
              }
            }
          }
          //----------- every stifness matrix ---------//

          var StifnessMatrixJson = [];
          for (var i = 0; i <= 5; i++) {
            StifnessMatrixJson[i] = {};
            for (var j = 0; j <= 5; j++) {
              // obj["U"+(dest-3+j-2)+(dest)] = 222;
              if (i == 0) {
                var origin = From * 3
                var dest = To * 3
                if (j < 3) {


                  StifnessMatrixJson[i]["U" + (origin - 2) + (origin - 3 + j + 1)] = StifnessMatrix[i][j];
                } else {
                  var x = "L" + (i + 1) + "" + (j - 2)
                  StifnessMatrixJson[i]["U" + (origin - 2) + (dest - 3 + j - 2)] = StifnessMatrix[i][j];

                }
              }
              if (i == 1) {
                if (j < 3) {
                  var x = "L" + (i) + "" + (j + 1)
                  StifnessMatrixJson[i]["U" + (origin - 1) + (origin - 3 + j + 1)] = StifnessMatrix[i][j];

                } else {
                  var x = "L" + (i) + "" + (j - 2)
                  StifnessMatrixJson[i]["U" + (origin - 1) + (dest - 3 + j - 2)] = StifnessMatrix[i][j];

                }
              }
              if (i == 2) {
                if (j < 3) {
                  var x = "L" + (i - 1) + "" + (j + 1)
                  StifnessMatrixJson[i]["U" + (origin) + (origin - 3 + j + 1)] = StifnessMatrix[i][j];

                } else {
                  var x = "L" + (i - 1) + "" + (j - 2)
                  StifnessMatrixJson[i]["U" + (origin) + (dest - 3 + j - 2)] = StifnessMatrix[i][j];

                }
              }
              if (i == 3) {
                if (j < 3) {
                  var x = "L" + (i - 2) + "" + (j + 1)
                  StifnessMatrixJson[i]["U" + (dest - 2) + (origin - 3 + j + 1)] = StifnessMatrix[i][j];

                } else {
                  var x = "L" + (i - 2) + "" + (j - 2)
                  StifnessMatrixJson[i]["U" + (dest - 2) + (dest - 3 + j - 2)] = StifnessMatrix[i][j];

                }
              }
              if (i == 4) {
                if (j < 3) {
                  var x = "L" + (i - 3) + "" + (j + 1)
                  StifnessMatrixJson[i]["U" + (dest - 1) + (origin - 3 + j + 1)] = StifnessMatrix[i][j];

                } else {
                  var x = "L" + (i - 3) + "" + (j - 2)
                  StifnessMatrixJson[i]["U" + (dest - 1) + (dest - 3 + j - 2)] = StifnessMatrix[i][j];

                }
              }
              if (i == 5) {
                if (j < 3) {
                  var x = "L" + (i - 4) + "" + (j + 1)
                  StifnessMatrixJson[i]["U" + (dest) + (origin - 3 + j + 1)] = StifnessMatrix[i][j];

                } else {
                  var x = "L" + (i - 4) + "" + (j - 2)
                  StifnessMatrixJson[i]["U" + (dest) + (dest - 3 + j - 2)] = StifnessMatrix[i][j];

                }
              }
            }
          }
          console.log(StifnessMatrix);
          ALlMembersArray.push(StifnessMatrixJson)
          //
          // const U11 = ALlMembersArray[0].map(x => x.U11);
        }
      }
      console.log(ALlMembersArray);
      console.log("--------------------------------------------");
      return (ALlMembersArray)

    } else {
      inputalert()
    }
  }
  function overAllMatrix(matricesArray, DOF) {
    var OverAllStifnessMatrix = [];
    for (var i = 0; i < DOF * 3; i++) {
      OverAllStifnessMatrix[i] = [];
      for (var j = 0; j < DOF * 3; j++) {
        OverAllStifnessMatrix[i][j] = 0
        // OverAllStifnessMatrix[i][j] = "0"

      }
    }
    for (var i = 0; i < DOF * 3; i++) {
      // OverAllStifnessMatrix[i] = [];
      for (var j = 0; j < DOF * 3; j++) {
        for (var index = 0; index < matricesArray.length; index++) {
          //             Object.keys(matricesArray[index][i]).filter((key) => key.match("U"+(i)+(j))).forEach((key) => {
          //     OverAllStifnessMatrix [i][j] +=matricesArray[index][i][key]
          // });
          if (matricesArray[index].find(x => x["U" + (j + 1) + (i + 1)]) != undefined) {
            OverAllStifnessMatrix[i][j] += matricesArray[index].find(x => x["U" + (j + 1) + (i + 1)])["U" + (j + 1) + (i + 1)]
            // OverAllStifnessMatrix[i][j] = parseFloat(OverAllStifnessMatrix[i][j]) + parseFloat(matricesArray[index].find(x => x["U" + (j + 1) + (i + 1)])["U" + (j + 1) + (i + 1)]);

          }
          // OverAllStifnessMatrix [i][j] += matricesArray[index][j]["U"+(i)+(j)]

          // OverAllStifnessMatrix [i][j] += matricesArray[index][j]["U"+(i)+(j)]

        }
      }
    }
    //----------- Every member Stifness matrix ---------------//
    console.log("Each member Stifness matrix array");
    console.log(matricesArray);
    console.log("OverAll Stifness Matrix");
    console.log(OverAllStifnessMatrix);
    return OverAllStifnessMatrix
  }
  function getForces(DOF) {

    var JointForceMatrix = [];
    var currentRow = 0
    for (var i = 0; i < DOF * 3; i += 3) {

      if ($("#ForceX" + ((i + 3) / 3)).attr("data-condition") != 1) {

        for (var j = 0; j < 1; j++) {
          JointForceMatrix[currentRow] = [];
          JointForceMatrix[currentRow + 1] = [];
          JointForceMatrix[currentRow + 2] = [];

          JointForceMatrix[currentRow][j] = $("#ForceX" + ((i + 3) / 3)).attr("data-value")
          JointForceMatrix[currentRow + 1][j] = $("#ForceY" + ((i + 3) / 3)).attr("data-value")
          JointForceMatrix[currentRow + 2][j] = $("#ForceZ" + ((i + 3) / 3)).attr("data-value")
        }
        currentRow += 3
        // console.log(currentRow);
      } else {

      }

    }
    // JointForceMatrix[currentRow][0] = 0
    // JointForceMatrix[currentRow + 1][0] = 0
    // JointForceMatrix[currentRow + 2][0] = 0
    return JointForceMatrix
  }
  // function ReduceMatrix(matrix, DOF) {
  //   const dimensions = [
  //     matrix.length,
  //     matrix.reduce((x, y) => Math.max(x, y.length), 0)
  //   ];
  //   var ReducedMatrix = [[]];
  //   var currentmatrixrow = 0
  //   var currentmatrixcol = 0

  //   for (var i = 0; i < DOF * 3; i++) {
  //     if (ReducedMatrix[currentmatrixrow].length == 0) {
  //     } else {
  //       currentmatrixrow++
  //       currentmatrixcol = 0
  //       ReducedMatrix[currentmatrixrow] = [];
  //       // ReducedMatrix[currentmatrixrow].filter(elm => elm)

  //     }

  //     for (var j = 0; j < DOF * 3; j++) {
  //       if (matrix[i][j] != "0") {
  //         ReducedMatrix[currentmatrixrow][currentmatrixcol] = matrix[i][j]
  //         currentmatrixcol++

  //       }
  //     }
  //   }
  //   for (var z = 0; z < currentmatrixrow; z++) {
  //     var newresult = ReducedMatrix[z].filter(elm => typeof elm == "number")


  //   }
  //   if (ReducedMatrix[currentmatrixrow].length == 0) {
  //     ReducedMatrix.pop()
  //   }

  //   return ReducedMatrix

  // };
  function isHingedRowOrColumn(matrix, index) {
    return matrix[index].every(value => value === 0) &&
      matrix.every(row => row[index] === 0);
  }

  function ReduceMatrix(matrix) {
    const dimensions = [matrix.length, matrix[0].length];
    var hingedIndices = [];

    // Identify rows and columns that correspond to hinged joints
    for (var i = 0; i < dimensions[0]; i++) {
      if (isHingedRowOrColumn(matrix, i)) {
        hingedIndices.push(i);
      }
    }

    var ReducedMatrix = [];

    // Filter out rows and columns based on the identified hingedIndices
    for (var i = 0; i < dimensions[0]; i++) {
      if (hingedIndices.includes(i)) continue; // Skip rows corresponding to hinged joints

      var newRow = [];
      for (var j = 0; j < dimensions[1]; j++) {
        if (hingedIndices.includes(j)) continue; // Skip columns corresponding to hinged joints
        newRow.push(matrix[i][j]);
      }
      ReducedMatrix.push(newRow);
    }

    return ReducedMatrix;
  }

  function multiplyMatrices(m1, m2) {
    var result = [];
    for (var i = 0; i < m1.length; i++) {
      result[i] = [];
      for (var j = 0; j < m2[0].length; j++) {
        var sum = 0;
        for (var k = 0; k < m1[0].length; k++) {
          sum += m1[i][k] * m2[k][j];
        }
        result[i][j] = sum;
      }
    }
    return result;
  }
  //---------- Degree of Freedom results ---------------------//
  function allUMatrix(UMatrix, DOF) {
    var AllDisplacemntMatrix = [];
    var currentRow = 0
    for (var i = 0; i < DOF * 3; i += 3) {
      AllDisplacemntMatrix[i] = [];
      AllDisplacemntMatrix[i + 1] = [];
      AllDisplacemntMatrix[i + 2] = [];
      if ($("#ForceX" + ((i + 3) / 3)).attr("data-condition") != 1) {

        for (var j = 0; j < 1; j++) {


          AllDisplacemntMatrix[i][j] = UMatrix[currentRow][j]
          AllDisplacemntMatrix[i + 1][j] = UMatrix[currentRow + 1][j]
          AllDisplacemntMatrix[i + 2][j] = UMatrix[currentRow + 2][j]
        }
        currentRow += 3
      } else {
        for (var j = 0; j < 1; j++) {


          AllDisplacemntMatrix[i][j] = 0
          AllDisplacemntMatrix[i + 1][j] = 0
          AllDisplacemntMatrix[i + 2][j] = 0
        }
      }

    }
    return AllDisplacemntMatrix
  }
  function GetNormalForces(UMatrix, membernumbers, Member) {
    var ALlMembersArray = []
    $(".ForcesOutput").html('')

    if (Checkinput()) {
      for (var links = 1; links <= membernumbers; links++) {
        var From = $("#MemberStart" + links + "").attr("data-joint")
        var To = $("#MemberEnd" + links + "").attr("data-joint")

        if (From == To) {

          inputalert()
        } else {
          var StartJoint = { X: $("#X" + From + "").attr("data-value"), Y: $("#Y" + From + "").attr("data-value"), Z: $("#Z" + From + "").attr("data-value"), isFree: $("[data-DFX" + From + "]").attr("data-DFX" + From + "") }
          var EndJoint = { X: $("#X" + To + "").attr("data-value"), Y: $("#Y" + To + "").attr("data-value"), Z: $("#Z" + To + "").attr("data-value"), isFree: $("[data-DFX" + To + "]").attr("data-DFX" + To + "") }
          var Lenght = Math.sqrt(Math.pow(EndJoint.X - StartJoint.X, 2) + Math.pow(EndJoint.Y - StartJoint.Y, 2) + Math.pow(EndJoint.Z - StartJoint.Z, 2))
          var L11 = (EndJoint.X - StartJoint.X) / Lenght
          var L12 = (EndJoint.Y - StartJoint.Y) / Lenght
          var L13 = (EndJoint.Z - StartJoint.Z) / Lenght
          var Area = $("#Area" + links + "").attr("data-value")
          var ME = $("#ME" + links + "").attr("data-value")
          var memberforce = Area * ME / Lenght * (
            (UMatrix[(To * 3 - 1)][0] - UMatrix[(From * 3 - 1)][0]) * L13 +
            (UMatrix[(To * 3 - 3)][0] - UMatrix[(From * 3 - 3)][0]) * L11 +
            (UMatrix[(To * 3 - 2)][0] - UMatrix[(From * 3 - 2)][0]) * L12

          )
          $(".ForcesOutput").append('<div class=""><div class="col-12">\n' +
            '                <div class="row">\n' +
            '                  <div class="col-12 mb-4 font-weight-bold text-center">\n' +
            '                   Force in link ' + links + ' between ' + From + ' and ' + To + ' Joints is\n' +
            '                  </div>\n' +
            '                  <div class="col-md-12 mb-3">\n' +
            '                    <h4> ' + memberforce + ' </h4>\n' +
            '\n' +
            '                  </div>\n' +
            '                </div>\n' +
            '\n' +
            '              </div>\n' +
            '</div>')
        }
      }

    }
  }
  // addJoint(Mainindex)
  // Checkindex(Mainindex)
  // NewCheckbox(Mainindex)
  //---- disable forces input if hinged button was clicked --------//
  $('input[name="jointType"]').click(function () {
    var boundaryCondition = document.querySelector('input[name="jointType"]:checked').value;
    var boundaryConditionValue = (boundaryCondition === "free") ? 0 : 1;

    if (boundaryConditionValue) {
      $("#ForceX").attr("Disabled", true);
      $("#ForceY").attr("Disabled", true);
      $("#ForceZ").attr("Disabled", true);
    } else {
      $("#ForceX").attr("Disabled", false);
      $("#ForceY").attr("Disabled", false);
      $("#ForceZ").attr("Disabled", false);
    }

  });
  $(".add-Joint").on('click', function () {

    // Checkindex(Mainindex)
    // Get input values
    var x = parseInt(document.getElementById("X").value);
    var y = parseInt(document.getElementById("Y").value);
    var z = parseInt(document.getElementById("Z").value);
    var forceX = parseInt(document.getElementById("ForceX").value);
    var forceY = parseInt(document.getElementById("ForceY").value);
    var forceZ = parseInt(document.getElementById("ForceZ").value);

    // Get boundary condition
    var boundaryCondition = document.querySelector('input[name="jointType"]:checked').value;
    var boundaryConditionValue = (boundaryCondition === "free") ? 0 : 1;
    if (boundaryConditionValue) {
      // Validate input values (ensure they are valid integers)
      if (isNaN(x) || isNaN(y) || isNaN(z)) {
        alert("Please enter valid integer values.");
        return;
      }
    } else {
      // Validate input values (ensure they are valid integers)
      if (isNaN(x) || isNaN(y) || isNaN(z) || isNaN(forceX) || isNaN(forceY) || isNaN(forceZ)) {
        alert("Please enter valid integer values.");
        return;
      }

    }
    if (jointExists(x, y, z)) {
      alert("joint already exists.");
      return;
    }

    Mainindex++

    if (boundaryConditionValue) {
      addJoint(Mainindex, x, y, z, 0, 0, 0, boundaryConditionValue)

    } else {
      addJoint(Mainindex, x, y, z, forceX, forceY, forceZ, boundaryConditionValue)
    }
    nodes.push(createNode(x, y, z, boundaryConditionValue, forceX, forceY, forceZ));
    NewCheckbox(Mainindex)
    // Reset input fields
    document.getElementById("X").value = "";
    document.getElementById("Y").value = "";
    document.getElementById("Z").value = "";
    document.getElementById("ForceX").value = "";
    document.getElementById("ForceY").value = "";
    document.getElementById("ForceZ").value = "";
    document.getElementById("free").checked = true;
    $("#ForceX").attr("Disabled", false);
    $("#ForceY").attr("Disabled", false);
    $("#ForceZ").attr("Disabled", false);
    Checkindex(Mainindex)
    $('#addJointModal').modal('hide');
  })


  $(".remove-Joint").on('click', function () {
    removeJoint(Mainindex - 1)
    Mainindex--
    Checkindex(Mainindex)

  })

  $(".add-Link").on('click', function () {

    Checkindex(Mainindex)

    // addLink(Linkindex)

    // Get input values
    var memberStart = parseInt(document.getElementById("MemberStart").value);
    var memberEnd = parseInt(document.getElementById("MemberEnd").value);
    var area = parseInt(document.getElementById("Area").value);
    var modulusOfElasticity = parseInt(document.getElementById("ME").value);

    // Validate input values (ensure they are valid integers)
    if (isNaN(memberStart) || isNaN(memberEnd) || isNaN(area) || isNaN(modulusOfElasticity)) {
      alert("Please enter valid integer values.");
      return;
    }
    // Ensure memberStart is not equal to memberEnd
    if (memberStart === memberEnd) {
      alert("Start and End joint numbers cannot be the same.");
      return;
    }

    // Ensure joint numbers exist
    if (memberStart <= 0 || memberStart > Mainindex || memberEnd <= 0 || memberEnd > Mainindex) {
      alert("Please enter valid joint numbers that exist.");
      return;
    }
    if (linkExists(memberStart, memberEnd)) {
      alert("A link between these joints already exists.");
      return;
    }
    Linkindex++

    addLink(Linkindex, memberStart, memberEnd, area, modulusOfElasticity);
    // draw the member to the space 
    createMember(memberStart - 1, memberEnd - 1);
    // Reset input fields
    document.getElementById("MemberStart").value = "";
    document.getElementById("MemberEnd").value = "";
    document.getElementById("Area").value = "";
    document.getElementById("ME").value = "";

    $('#addLinkModal').modal('hide');
  })

  $(".remove-Link").on('click', function () {
    removeLink(Linkindex)
    Linkindex--
    Checkindex(Mainindex)

  })

  $(document).on("click", "#Random-Val", function () {
    $("div[type=number]").each(function (index, object) {
      $(object).val(Math.floor((Math.random() * 100) + 1))
    })
  })
  //   function math.inv(matrix) {
  //     const n = matrix.length;

  //     // Create an augmented matrix with the identity matrix
  //     let augmented = matrix.map((row, i) => [...row, ...Array(n).fill(0).map((_, j) => i === j ? 1 : 0)]);

  //     // Perform Gaussian elimination
  //     for (let i = 0; i < n; i++) {
  //         // Find the maximum value in the current column
  //         let maxRow = i;
  //         for (let k = i + 1; k < n; k++) {
  //             if (Math.abs(augmented[k][i]) > Math.abs(augmented[maxRow][i])) {
  //                 maxRow = k;
  //             }
  //         }

  //         // Swap rows to move the maximum value to the pivot position
  //         if (i !== maxRow) {
  //             [augmented[i], augmented[maxRow]] = [augmented[maxRow], augmented[i]];
  //         }

  //         // Check if the matrix is singular (determinant is zero)
  //         if (augmented[i][i] === 0) {
  //             throw new Error('Matrix is singular and cannot be inverted');
  //         }

  //         // Normalize the pivot row
  //         const pivot = augmented[i][i];
  //         for (let j = 0; j < 2 * n; j++) {
  //             augmented[i][j] /= pivot;
  //         }

  //         // Eliminate the current column from other rows
  //         for (let k = 0; k < n; k++) {
  //             if (k !== i) {
  //                 const factor = augmented[k][i];
  //                 for (let j = 0; j < 2 * n; j++) {
  //                     augmented[k][j] -= factor * augmented[i][j];
  //                 }
  //             }
  //         }
  //     }

  //     // Extract the inverse matrix from the augmented matrix
  //     let inverse = augmented.map(row => row.slice(n));

  //     return inverse;
  // }
  $("#Calc").on('click', function () {
    if (Mainindex == 0 || Linkindex == 0) {
      alert("Please add joints and members before running.");
      return
    }
    // GenerateStifnessMatrices(Linkindex,2)
    // overAllMatrix(GenerateStifnessMatrices(Linkindex),Mainindex)
    getForces(Mainindex)
    console.log(getForces(Mainindex));
    var OVM = overAllMatrix(GenerateStifnessMatrices(Linkindex), Mainindex)
    // ReduceMatrix(OVM,Mainindex)
    //----------- Reduced Stifness Matrix ----------------//
    console.log("Reduced Stifness Matrix");
    console.log(ReduceMatrix(OVM, Mainindex));
    // console.log(math.inv(overAllMatrix(GenerateStifnessMatrices(Linkindex),Mainindex)));
    console.log("Reduced Stifness Matrix inverse");
    var store = ReduceMatrix(OVM, Mainindex)
    console.log(store);
    try {
      console.log(math.inv(store));
      math.inv(store)
    } catch (err) {
      alert("structure is not properly constrained or unstable")
    }
    var mResult = multiplyMatrices(math.inv(store), getForces(Mainindex))
    //---------------
    console.log(mResult);
    console.log("Force Matrix");

    console.log(getForces(Mainindex));
    //---------- Degree of Freedom Values --------------//
    console.log("Degrees of Freedom Values");

    console.log(allUMatrix(mResult, Mainindex));
    // console.table(mResult)
    /* it shows the matrix in a table */

    GetNormalForces(allUMatrix(mResult, Mainindex), Linkindex, Mainindex)
    // console.log(GenerateStifnessMatrices(Linkindex,2));
    //     var XF,YF,ZF,XT,YT,ZT,Lenght,L11,L12,L13,E,A
    //     XF=$("#XF").val()
    //     YF=$("#YF").val()
    //     ZF=$("#ZF").val()
    //     XT=$("#XT").val()
    //     YT=$("#YT").val()
    //     ZT=$("#ZT").val()
    //     E=$("#E").val()
    //     Area=$("#Area").val()
    //     if (XF==''||isNaN(XF)
    //     ||YF==''||isNaN(YF)
    //     ||ZF==''||isNaN(ZF)
    //     ||XT==''||isNaN(XT)
    //     ||YT==''||isNaN(YT)
    //     ||ZT==''||isNaN(ZT)
    //     ||E==''||isNaN(E)
    //     ||Area==''||isNaN(Area)
    //   ) {
    //       alert("Field Error");
    //     }else {
    //       Lenght=Math.sqrt(Math.pow(XT-XF,2)+Math.pow(YT-YF,2)+Math.pow(ZT-ZF,2))
    // L11=(XT-XF)/Lenght
    // L12=(YT-YF)/Lenght
    // L13=(ZT-ZF)/Lenght
    //
    //       $(".L11").html(L11)
    //       $(".L12").html(L12)
    //       $(".L13").html(L13)
    //       $(".L12SQ").html(Math.pow(L12,2))
    //       $(".L13SQ").html(Math.pow(L13,2))
    //       $(".L11L12").html(L11*L12)
    //       $(".L11L13").html(L11*L13)
    //       $(".L12L13").html(L12*L13)
    //       $(".L-11").html(-1*L11)
    //       $(".L-12").html(-1*L12)
    //       $(".L-13").html(-1*L13)
    //       $(".L-12SQ").html(-1*Math.pow(L12,2))
    //       $(".L-13SQ").html(-1*Math.pow(L13,2))
    //       $(".L-11L-12").html(-1*L11*L12)
    //       $(".L-11L-13").html(-1*L11*L13)
    //       $(".L-12L-13").html(-1*L12*L13)
    //
    //
    //       $('td').each(function(i, obj) {
    //           var price=Number($(obj).text())
    //           var lastPirce=(price*(E*Area/Lenght)).toFixed(3)
    //           $(obj).text( lastPirce)
    //       });
    //     }

  })
  setTimeout(function () {
    console.log(Mainindex);
    Checkindex(Mainindex)

  }, 1000)

  //-------- export truss to sap2000 -----------//
  // Function to create and download the .s2k file
  // Function to create and download the .s2k file
  function exportToSAP2000() {
    let content = `TABLE:  "PROGRAM CONTROL"
   ProgramName=SAP2000   Version=24.0.0   ProgLevel=Ultimate   LicenseNum=3010*1QBC5HFHZYCMCJ6   LicenseOS=Yes   LicenseSC=Yes   LicenseHT=No   CurrUnits="Tonf, m, C"   SteelCode="AISC 360-16"   ConcCode="ACI 318-19"   AlumCode="AA 2015" _
        ColdCode=AISI-16   RegenHinge=Yes
 
TABLE:  "ACTIVE DEGREES OF FREEDOM"
   UX=Yes   UY=Yes   UZ=Yes   RX=Yes   RY=Yes   RZ=Yes
 
TABLE:  "ANALYSIS OPTIONS"
   Solver=Advanced   SolverProc=Auto   Force32Bit=No   StiffCase=None   GeomMod=None   HingeOpt="In Elements"   NumAThreads=0   MaxFileSize=0   NumDThreads=0   NumRThreads=0   UseMMFiles="Program Determined"   AllowDiff=No
 
TABLE:  "COORDINATE SYSTEMS"
   Name=GLOBAL   Type=Cartesian   X=0   Y=0   Z=0   AboutZ=0   AboutY=0   AboutX=0
 
TABLE:  "MATERIAL PROPERTIES 01 - GENERAL"
   Material=C30/37   Type=Concrete   Grade=C30/37   SymType=Isotropic   TempDepend=No   Color=Blue   GUID=33ad11e3-6207-4548-9d26-f71f3f16cea2   Notes="EN 1992-1-1 per EN 206-1 C30/37 6/25/2024 3:11:34 AM"
   Material=S355   Type=Steel   Grade=S355   SymType=Isotropic   TempDepend=No   Color=Gray8Dark   Notes="EN 1993-1-1 per EN 10025-2 S355 6/25/2024 3:11:34 AM"
   Material=Tendon   Type=Tendon   SymType=Uniaxial   TempDepend=No   Color=Magenta   GUID=52b6e5c4-1822-4c8b-bd75-d3617d182421   Notes="Tendon added 6/25/2024 3:23:03 AM"
 
TABLE:  "MATERIAL PROPERTIES 02 - BASIC MECHANICAL PROPERTIES"
   Material=C30/37   UnitWeight=2.5485376913926   UnitMass=0.259878515917928   E1=3365063.43433399   G12=1402109.76430583   U12=0.2   A1=1E-05
   Material=S355   UnitWeight=7.84904757236607   UnitMass=0.800380070686609   E1=21414040.0366708   G12=8236169.24487338   U12=0.3   A1=1.17E-05
   Material=Tendon   UnitWeight=7.84904757236607   UnitMass=0.800380070686609   E1=20037484.3449687   A1=1.16999994421006E-05
 
TABLE:  "MATERIAL PROPERTIES 03A - STEEL DATA"
   Material=S355   Fy=36199.9248238959   Fu=52005.5258033435   EffFy=39819.9173062855   EffFu=57206.0783836778   SSCurveOpt=Simple   SSHysType=Kinematic   SHard=0.015   SMax=0.11   SRup=0.17   FinalSlope=-0.1   CoupModType="Von Mises"
 
TABLE:  "MATERIAL PROPERTIES 03B - CONCRETE DATA"
   Material=C30/37   Fc=3059.14857666726   eFc=3059.14857666726   LtWtConc=No   SSCurveOpt=Mander   SSHysType=Takeda   SFc=0.00181818   SCap=0.005   FinalSlope=-0.1   FAngle=0   DAngle=0   CoupModType="Modified Darwin-Pecknold"
 
TABLE:  "MATERIAL PROPERTIES 03J - COUPLED NONLINEAR VON MISES DATA"
   Material=S355   YieldStress=39819.9173062855   LinIsoHard=No   LinKinHard=No   NLIsoSaHard=No
   Material=Tendon   YieldStress=172322.365366731   LinIsoHard=No   LinKinHard=No   NLIsoSaHard=No
 
TABLE:  "MATERIAL PROPERTIES 06 - DAMPING PARAMETERS"
   Material=C30/37   ModalRatio=0   VisMass=0   VisStiff=0   HysMass=0   HysStiff=0
   Material=S355   ModalRatio=0   VisMass=0   VisStiff=0   HysMass=0   HysStiff=0
   Material=Tendon   ModalRatio=0   VisMass=0   VisStiff=0   HysMass=0   HysStiff=0
 
TABLE:  "MATERIAL PROPERTIES 09 - ACCEPTANCE CRITERIA"
   Material=C30/37   IOTens=0.01   LSTens=0.02   CPTens=0.05   IOComp=-0.003   LSComp=-0.006   CPComp=-0.015   IgnoreTens=Yes
   Material=S355   IOTens=0.01   LSTens=0.02   CPTens=0.05   IOComp=-0.005   LSComp=-0.01   CPComp=-0.02
   Material=Tendon   IOTens=0.015   LSTens=0.023   CPTens=0.03   IOComp=-0.015   LSComp=-0.023   CPComp=-0.03
 
TABLE:  "REBAR SIZES"
   RebarID=#2   Area=3.2258E-05   Diameter=0.00635
   RebarID=#3   Area=7.09675996154547E-05   Diameter=0.009525
   RebarID=#4   Area=0.000129032001922727   Diameter=0.0127
   RebarID=#5   Area=0.000199999601538181   Diameter=0.015875
   RebarID=#6   Area=0.000283870398461819   Diameter=0.01905
   RebarID=#7   Area=0.000387096015381813   Diameter=0.022225
   RebarID=#8   Area=0.000509676413843632   Diameter=0.0254
   RebarID=#9   Area=0.00064516   Diameter=0.0286512005329132
   RebarID=#10   Area=0.00081935318769455   Diameter=0.0322579995155334
   RebarID=#11   Area=0.00100644956308365   Diameter=0.0358139991521835
   RebarID=#14   Area=0.00145161   Diameter=0.0430021989583969
   RebarID=#18   Area=0.00258064   Diameter=0.0573277992248535
   RebarID=10M   Area=0.000100000002655387   Diameter=0.011300000667572
   RebarID=15M   Area=0.000200000005310774   Diameter=0.0159999999403954
   RebarID=20M   Area=0.000300000017579794   Diameter=0.0194999997854233
   RebarID=25M   Area=0.000500000022890568   Diameter=0.0252000016093254
   RebarID=30M   Area=0.000700000008974075   Diameter=0.0299000008821487
   RebarID=35M   Area=0.00100000004578114   Diameter=0.0357000011444092
   RebarID=45M   Area=0.00150000010712624   Diameter=0.0437000003576279
   RebarID=55M   Area=0.00250000007599831   Diameter=0.0564000033855438
   RebarID=6d   Area=2.83000004149973E-05   Diameter=0.006000000166893
   RebarID=8d   Area=5.02999995571375E-05   Diameter=0.00799999997019768
   RebarID=10d   Area=7.85000013634562E-05   Diameter=0.00999999977350235
   RebarID=12d   Area=0.000113000009249449   Diameter=0.012000000333786
   RebarID=14d   Area=0.000154000010818839   Diameter=0.0140000008940697
   RebarID=16d   Area=0.000201000015431643   Diameter=0.0159999999403954
   RebarID=20d   Area=0.000314000005453825   Diameter=0.0199999995470047
   RebarID=25d   Area=0.000491000008711815   Diameter=0.0250000001907349
   RebarID=26d   Area=0.000531000029001236   Diameter=0.0259999997138977
   RebarID=28d   Area=0.000616000043275356   Diameter=0.0280000017881393
   RebarID=N12   Area=0.000113000009249449   Diameter=0.012000000333786
   RebarID=N16   Area=0.000201000015431643   Diameter=0.0159999999403954
   RebarID=N20   Area=0.000314000005453825   Diameter=0.0199999995470047
   RebarID=N24   Area=0.000452000036997795   Diameter=0.024000000667572
   RebarID=N28   Area=0.000616000043275356   Diameter=0.0280000017881393
   RebarID=N32   Area=0.00080400006172657   Diameter=0.0319999998807907
   RebarID=N36   Area=0.00102000001747131   Diameter=0.036000001001358
 
TABLE:  "LOAD PATTERN DEFINITIONS"
   LoadPat=DEAD   DesignType=Dead   SelfWtMult=1   GUID=e9a26420-67f3-447d-bc87-a0e9e4e0433a
 
TABLE:  "AUTO WAVE 3 - WAVE CHARACTERISTICS - GENERAL"
   WaveChar=Default   WaveType="From Theory"   KinFactor=1   SWaterDepth=45   WaveHeight=18   WavePeriod=12   WaveTheory=Linear
 
TABLE:  "FUNCTION - RESPONSE SPECTRUM - USER"
   Name=UNIFRS   Period=0   Accel=1   FuncDamp=0.05
   Name=UNIFRS   Period=1   Accel=1
 
TABLE:  "FUNCTION - TIME HISTORY - USER"
   Name=RAMPTH   Time=0   Value=0
   Name=RAMPTH   Time=1   Value=1
   Name=RAMPTH   Time=4   Value=1
   Name=UNIFTH   Time=0   Value=1
   Name=UNIFTH   Time=1   Value=1
 
TABLE:  "FUNCTION - POWER SPECTRAL DENSITY - USER"
   Name=UNIFPSD   Frequency=0   Value=1
   Name=UNIFPSD   Frequency=1   Value=1
 
TABLE:  "FUNCTION - STEADY STATE - USER"
   Name=UNIFSS   Frequency=0   Value=1
   Name=UNIFSS   Frequency=1   Value=1
 
TABLE:  "GROUPS 1 - DEFINITIONS"
   GroupName=All   Selection=Yes   SectionCut=Yes   Steel=Yes   Concrete=Yes   Aluminum=Yes   ColdFormed=Yes   Stage=Yes   Bridge=Yes   AutoSeismic=No   AutoWind=No   SelDesSteel=No   SelDesAlum=No   SelDesCold=No   MassWeight=Yes   Color=Red
 
TABLE:  "JOINT PATTERN DEFINITIONS"
   Pattern=Default
 
TABLE:  "MASS SOURCE"
   MassSource=MSSSRC1   Elements=Yes   Masses=Yes   Loads=No   IsDefault=Yes
 
TABLE:  "FUNCTION - PLOT FUNCTIONS"
   PlotFunc="Input Energy"   Type=Energy   Component=Input   Mode=All
 
TABLE:  "LOAD CASE DEFINITIONS"
   Case=DEAD   Type=LinStatic   InitialCond=Zero   DesTypeOpt="Prog Det"   DesignType=Dead   DesActOpt="Prog Det"   DesignAct=Non-Composite   AutoType=None   RunCase=Yes   CaseStatus="Not Run"   GUID=e3682f8e-78f2-4526-8c84-ab822ff2cca8
   Case=MODAL   Type=LinModal   InitialCond=Zero   DesTypeOpt="Prog Det"   DesignType=Other   DesActOpt="Prog Det"   DesignAct=Other   AutoType=None   RunCase=Yes   CaseStatus="Not Run"   GUID=32c8970b-973a-4e02-b3d3-351f332aceea
 
TABLE:  "CASE - STATIC 1 - LOAD ASSIGNMENTS"
   Case=DEAD   LoadType="Load pattern"   LoadName=DEAD   LoadSF=1
 
TABLE:  "CASE - MODAL 1 - GENERAL"
   Case=MODAL   ModeType=Eigen   MaxNumModes=12   MinNumModes=1   EigenShift=0   EigenCutoff=0   EigenTol=1E-09   AutoShift=Yes
 
`;


    // Joint coordinates section
    content += 'TABLE:  "JOINT COORDINATES"\n';
    $(".Joints .joint").each(function () {
      const jointId = $(this).attr('class').match(/joint(\d+)/)[1];
      const x = $(this).find(`#X${jointId}`).data('value');
      const y = $(this).find(`#Y${jointId}`).data('value');
      const z = $(this).find(`#Z${jointId}`).data('value');
      content += `   Joint=${jointId}   CoordSys=GLOBAL   CoordType=Cartesian   XorR=${x}   Y=${y}   Z=${z}   SpecialJt=No   GlobalX=${x}   GlobalY=${y}   GlobalZ=${z}\n`;
    });
    content += '\n';

    // Connectivity section for truss elements
    content += 'TABLE:  "CONNECTIVITY - FRAME"\n';
    $(".Links .Link").each(function () {
      const linkId = $(this).attr('class').match(/Link(\d+)/)[1];
      const startJoint = $(this).find(`#MemberStart${linkId}`).data('joint');
      const endJoint = $(this).find(`#MemberEnd${linkId}`).data('joint');
      const x1 = parseInt($(this).find(`#X${startJoint}`).data('value'));
      const y1 = parseInt($(this).find(`#Y${startJoint}`).data('value'));
      const z1 = parseInt($(this).find(`#Z${startJoint}`).data('value'));
      const x2 = parseInt($(this).find(`#X${endJoint}`).data('value'));
      const y2 = parseInt($(this).find(`#Y${endJoint}`).data('value'));
      const z2 = parseInt($(this).find(`#Z${endJoint}`).data('value'));
      const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2) + Math.pow(z2 - z1, 2));
      const centroidX = (x1 + x2) / 2;
      const centroidY = (y1 + y2) / 2;
      const centroidZ = (z1 + z2) / 2;
      content += `   Frame=${linkId}   JointI=${startJoint}   JointJ=${endJoint}   IsCurved=No   Length=${length}   CentroidX=${centroidX}   CentroidY=${centroidY}   CentroidZ=${centroidZ}  \n`;
    });
    content += '\n';

    // Supports section (assuming it's needed)
    content += 'TABLE:  "JOINT RESTRAINT ASSIGNMENTS"\n';
    $(".Joints .joint").each(function () {
      const jointId = $(this).attr('class').match(/joint(\d+)/)[1];
      const condition = $(this).find(`#inlineCheckbox${jointId}`).data('value');
      if (condition) {
        const UX = condition === 1 ? 'Yes' : 'No';
        const UY = condition === 1 ? 'Yes' : 'No';
        const UZ = condition === 1 ? 'Yes' : 'No';
        content += `   Joint=${jointId}   U1=${UX}   U2=${UY}   U3=${UZ}   R1=No   R2=No   R3=No\n`;

      }
      // const UX = condition === 1 ? 'Yes' : 'No';
      // const UY = condition === 1 ? 'Yes' : 'No';
      // const UZ = condition === 1 ? 'Yes' : 'No';
      // content += `   Joint=${jointId}   U1=${UX}   U2=${UY}   U3=${UZ}   R1=No   R2=No   R3=No\n`;
    });
    content += '\n';
    // Forces section
    content += 'TABLE:  "JOINT LOADS - FORCE"\n';
    $(".Joints .joint").each(function () {
      const jointId = $(this).attr('class').match(/joint(\d+)/)[1];
      const forceX = $(this).find(`#ForceX${jointId}`).data('value') || 0;
      const forceY = $(this).find(`#ForceY${jointId}`).data('value') || 0;
      const forceZ = $(this).find(`#ForceZ${jointId}`).data('value') || 0;
      const guid = $(this).find(`#GUID${jointId}`).data('value');
      if (forceX !== 0 || forceY !== 0 || forceZ !== 0) {
        content += `   Joint=${jointId}   LoadPat=DEAD   CoordSys=GLOBAL   F1=${forceX}   F2=${forceY}   F3=${forceZ}   M1=0   M2=0   M3=0  \n`;
      }
    });
    content += '\n';


    content += `TABLE:  "FRAME DESIGN PROCEDURES"
   Frame=1   DesignProc="No Design"
 
TABLE:  "PREFERENCES - DIMENSIONAL"
   MergeTol=0.001   FineGrid=0.25   Nudge=0.25   SelectTol=3   SnapTol=12   SLineThick=2   PLineThick=4   MaxFont=8   MinFont=3   AutoZoom=10   ShrinkFact=70   TextFileLen=240
 
TABLE:  "PREFERENCES - STEEL DESIGN - AISC 360-16"
   THDesign=Envelopes   FrameType=SMF   PatLLF=0.75   SRatioLimit=0.95   MaxIter=1   SDC=D   SeisCode=No   SeisLoad=No   ImpFactor=1   SystemRho=1   SystemSds=0.5   SystemR=8   SystemCd=5.5   Omega0=3   Provision=LRFD _
        AMethod="Direct Analysis"   SOMethod="General 2nd Order"   SRMethod="Tau-b Fixed"   NLCoeff=0.002   PhiB=0.9   PhiC=0.9   PhiTY=0.9   PhiTF=0.75   PhiV=0.9   PhiVRolledI=1   PhiVT=0.9   PlugWeld=Yes   HSSWelding=ERW   HSSReduceT=No _
        CheckDefl=No   DLRat=120   SDLAndLLRat=120   LLRat=360   TotalRat=240   NetRat=240
 
TABLE:  "PREFERENCES - CONCRETE DESIGN - ACI 318-19"
   THDesign=Envelopes   NumCurves=24   NumPoints=11   MinEccen=Yes   BCCDesign=Yes   IgnoreBPu=Yes   CTorsion=Yes   PatLLF=0.75   UFLimit=0.95   SeisCat=D   Rho=1   Sds=0.5   PhiT=0.9   PhiCTied=0.65   PhiCSpiral=0.75   PhiV=0.75 _
        PhiVSeismic=0.6   PhiVJoint=0.85   TanTheta=1
 
TABLE:  "PREFERENCES - CONCRETE SHELL DESIGN - EUROCODE 2-2004"
   Country="CEN Default"   GammaS=1.15   GammaC=1.5   AlphaCC=1
 
TABLE:  "PREFERENCES - ALUMINUM DESIGN - AA 2015"
   THDesign=Envelopes   SRatioLimit=1   Provision=LRFD   LatFact=1.33333333333333   UseLatFact=No   Bridge=No   PhiTy=0.9   PhiTr=0.75   PhiC=0.9   PhiBo=0.9   PhiBr=0.75   PhiVo=0.9   PhiVr=0.75
 
TABLE:  "PREFERENCES - COLD FORMED DESIGN - AISI-16"
   THDesign=Envelopes   FrameType="Braced Frame"   SRatioLimit=1   SOMethod="General 2nd Order"   Provision=LRFD   LatFact=1.33333333333333   UseLatFact=No   PhiTy=0.9   PhiTr=0.75   PhiC=0.85   PhiB=0.9   PhiBPipe=0.95   PhiV=0.95
 
TABLE:  "OPTIONS - COLORS - DISPLAY"
   DeviceType=Screen   Points=Blue   LinesFrame=Blue   LinesFrmDL=Blue   LinesCable=Green   LinesTendon=Green   SpringLinks=Green   Restraints=Green   Releases=Green   Axes=Cyan   Text=Black   ShadowLines=Gray8Dark   GuideLines=Gray8Dark _
        Highlight=Red   Selection=10504778   AreaFillBot=Red   AreaFillTop=16744703   AreaFillSd=Red   AreaEdge=DarkRed   SolidF1=Red   SolidF2=Blue   SolidF3=Green   SolidF4=Yellow   SolidF5=White   SolidF6=Cyan   SolidEdge=DarkRed _
        Floor=Gray4   Background=White   BGLowLeft=White   BGLowRight=White   BGUpRight=White   Darkness=0
   DeviceType=Printer   Points=Gray8Dark   LinesFrame=Black   LinesFrmDL=Gray4   LinesCable=Black   LinesTendon=Black   SpringLinks=Gray8Dark   Restraints=Gray8Dark   Releases=Gray4   Axes=Black   Text=Black   ShadowLines=Gray4 _
        GuideLines=Gray4   Highlight=Black   Selection=Black   AreaFillBot=Gray4   AreaFillTop=Gray8Dark   AreaFillSd=Gray4   AreaEdge=Black   SolidF1=Gray1Light   SolidF2=Gray2   SolidF3=Gray3   SolidF4=Gray4   SolidF5=Gray5 _
        SolidF6=Gray6   SolidEdge=Black   Floor=Gray4   Background=White   BGLowLeft=White   BGLowRight=White   BGUpRight=White   Darkness=0.5
   DeviceType="Color Printer"   Points=Blue   LinesFrame=Blue   LinesFrmDL=Blue   LinesCable=Green   LinesTendon=Green   SpringLinks=Green   Restraints=Green   Releases=Green   Axes=Cyan   Text=Black   ShadowLines=Gray8Dark _
        GuideLines=Gray8Dark   Highlight=Red   Selection=10504778   AreaFillBot=Red   AreaFillTop=16744703   AreaFillSd=Red   AreaEdge=DarkRed   SolidF1=Red   SolidF2=Blue   SolidF3=Green   SolidF4=Yellow   SolidF5=White   SolidF6=Cyan _
        SolidEdge=DarkRed   Floor=Gray4   Background=White   BGLowLeft=White   BGLowRight=White   BGUpRight=White   Darkness=0.5
 
TABLE:  "OPTIONS - COLORS - OUTPUT"
   DeviceType=Screen   Contour1=13107400   Contour2=6553828   Contour3=Red   Contour4=16639   Contour5=Orange   Contour6=43775   Contour7=54527   Contour8=Yellow   Contour9=65408   Contour10=Green   Contour11=8453888   Contour12=Cyan _
        Contour13=16755200   Contour14=16733440   Contour15=Blue   Transpare=0.5   Ratio1=Cyan   Ratio2=Green   Ratio3=Yellow   Ratio4=Orange   Ratio5=Red   RatioNotD=Gray4   RatioNotC=Red   RatioVal1=0.5   RatioVal2=0.7   RatioVal3=0.9 _
        RatioVal4=1   DFillPos=Blue   DFillNeg=Red   DFillRPos=Green   DFillRNeg=Green
   DeviceType=Printer   Contour1=Black   Contour2=3158064   Contour3=4210752   Contour4=5263440   Contour5=6316128   Contour6=7368816   Contour7=Gray8Dark   Contour8=Gray7   Contour9=Gray6   Contour10=Gray5   Contour11=Gray4 _
        Contour12=Gray3   Contour13=Gray2   Contour14=Gray1Light   Contour15=White   Transpare=0   Ratio1=Gray2   Ratio2=Gray4   Ratio3=Gray8Dark   Ratio4=4210752   Ratio5=Black   RatioNotD=Gray4   RatioNotC=Black   RatioVal1=0.5 _
        RatioVal2=0.7   RatioVal3=0.9   RatioVal4=1   DFillPos=Gray8Dark   DFillNeg=Gray8Dark   DFillRPos=4210752   DFillRNeg=4210752
   DeviceType="Color Printer"   Contour1=13107400   Contour2=6553828   Contour3=Red   Contour4=16639   Contour5=Orange   Contour6=43775   Contour7=54527   Contour8=Yellow   Contour9=65408   Contour10=Green   Contour11=8453888 _
        Contour12=Cyan   Contour13=16755200   Contour14=16733440   Contour15=Blue   Transpare=0   Ratio1=Cyan   Ratio2=Green   Ratio3=Yellow   Ratio4=Orange   Ratio5=Red   RatioNotD=Gray4   RatioNotC=Red   RatioVal1=0.5   RatioVal2=0.7 _
        RatioVal3=0.9   RatioVal4=1   DFillPos=Blue   DFillNeg=Red   DFillRPos=Green   DFillRNeg=Green
 
TABLE:  "DATABASE FORMAT TYPES"
   UnitsCurr=Yes   OverrideE=No
 
TABLE:  "PROJECT INFORMATION"
   Item="Company Name"   Data=test
   Item="Client Name"
   Item="Project Name"
   Item="Project Number"
   Item="Model Name"
   Item="Model Description"
   Item="Revision Number"
   Item="Frame Type"
   Item=Engineer
   Item=Checker
   Item=Supervisor
   Item="Issue Code"
   Item="Design Code"
 
END TABLE DATA
`;

    // Create a blob from the content
    const blob = new Blob([content], { type: 'text/plain' });

    // Create a link element
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'model.s2k';

    // Append the link to the body (not necessary, but needed for Firefox)
    document.body.appendChild(link);

    // Simulate click to trigger download
    link.click();

    // Remove the link from the document
    document.body.removeChild(link);
  }

  $("#export-btn").on("click", function () {
    if (Mainindex == 0 || Linkindex == 0) {
      alert("Please add joints and members before export.");

    } else {
      alert("Joint Loads Will be added to Load Case 'DEAD'.");
      exportToSAP2000()
    }

  })
  // document.getElementById('export-btn').addEventListener('click', exportToSAP2000);

  // ------- for develop only ------//
  // Mainindex++
  // addJoint(Mainindex, 0, 0, 0, 0, 0, 0, 1)
  // ToggleFixed(Mainindex)
  // nodes.push(createNode(0, 0, 0, 1, 0, 0, 0));

  // Mainindex++
  // addJoint(Mainindex, 4, 0, 0, 0, 0, 0, 1)
  // nodes.push(createNode(4, 0, 0, 1, 0, 0, 0));

  // ToggleFixed(Mainindex)

  // Mainindex++
  // addJoint(Mainindex, 2, 2, 4, 8, 0, -10, 0)
  // nodes.push(createNode(2, 2, 4, 0, 8, 0, -10));
  // ToggleFixed(Mainindex)

  // Mainindex++
  // addJoint(Mainindex, 4, 4, 0, 0, 0, 0, 1)
  // nodes.push(createNode(4, 4, 0, 1, 0, 0, 0));
  // ToggleFixed(Mainindex)
  // Mainindex++
  // addJoint(Mainindex, 0, 4, 0, 0, 0, 0, 1)
  // nodes.push(createNode(0, 4, 0, 1, 0, 0, 0));
  // ToggleFixed(Mainindex)

  // Linkindex++

  // addLink(Linkindex, 1, 3, 1, 1)
  // setTimeout(() => {
  //   createMember(1 - 1, 3 - 1);

  // }, 1000)
  // Linkindex++

  // addLink(Linkindex, 2, 3, 1, 1)
  // Linkindex++
  // setTimeout(() => {
  //   createMember(2 - 1, 3 - 1);

  // }, 1000)
  // addLink(Linkindex, 4, 3, 1, 1)
  // Linkindex++
  // setTimeout(() => {
  //   createMember(4 - 1, 3 - 1);

  // }, 1000)
  // addLink(Linkindex, 5, 3, 1, 1)
  // setTimeout(() => {
  //   createMember(5 - 1, 3 - 1);

  // }, 1000)
  // Function to add joints and create nodes in 3D space
  // Function to add joints and nodes
  // function addJointsAndNodes() {
  //   const size = 10;
  //   const height = 10;
  //   const layers = 3; // Reduced number of layers for better stability

  //   for (let layer = 0; layer < layers; layer++) {
  //     for (let row = 0; row < 4; row++) { // Reduced rows for simplification
  //       for (let col = 0; col < 4; col++) { // Reduced columns for simplification
  //         let x = col * size;
  //         let y = row * size;
  //         let z = layer * height;
  //         Mainindex++;
  //         let isFixed = (layer === 0 && (row === 0 || row === 3) && (col === 0 || col === 3) || layer === 0);
  //         let Fx = 0, Fy = 0, Fz = 0;
  //         if (layer === 1 && row === 1 && col === 1) Fy = -10; // Apply a force at the center
  //         if (layer === 2 ) Fx = -10; // Apply a force at the center

  //         addJoint(Mainindex, x, y, z, Fx, Fy, Fz, isFixed ? 1 : 0);
  //         if (isFixed) ToggleFixed(Mainindex);
  //         nodes.push(createNode(x, y, z, isFixed, Fx, Fy, Fz));

  //       }
  //     }
  //   }
  // }

  // // Function to add links (members) between nodes
  // function addLinks() {
  //   const layers = 3;
  //   const nodesPerLayer = 16; // Reduced number of nodes per layer for simplicity

  //   for (let layer = 0; layer < layers; layer++) {
  //     for (let row = 0; row < 4; row++) {
  //       for (let col = 0; col < 4; col++) {
  //         let currentNode = layer * 16 + row * 4 + col ;

  //         // Connect to the next column in the same row
  //         if (col < 3) {
  //           let nextNode = currentNode + 1;
  //           addLink(Linkindex++, currentNode + 1, nextNode + 1, 1, 1);
  //           setTimeout(() => createMember(currentNode, nextNode), 1000);
  //         }

  //         // Connect to the next row in the same layer
  //         if (row < 3) {
  //           let nextNode = currentNode + 4;
  //           addLink(Linkindex++, currentNode + 1, nextNode + 1, 1, 1);
  //           setTimeout(() => createMember(currentNode, nextNode), 1000);
  //         }

  //         // Connect to the next layer in the same column
  //         if (layer < layers - 1) {
  //           let nextNode = currentNode + 16;
  //           addLink(Linkindex++, currentNode + 1, nextNode + 1, 1, 1);
  //           setTimeout(() => createMember(currentNode, nextNode), 1000);
  //         }

  //         // Add diagonal members in each layer
  //         if (row < 3 && col < 3) {
  //           let diagonalNode1 = currentNode + 5; // Diagonal in the same layer
  //           let diagonalNode2 = currentNode + 4 + 1; // Diagonal in the next layer
  //           if (diagonalNode1 < (layer + 1) * 16) {
  //             addLink(Linkindex++, currentNode + 1, diagonalNode1 + 1, 1, 1);
  //             setTimeout(() => createMember(currentNode, diagonalNode1), 1000);
  //           }
  //           if (diagonalNode2 < (layer + 1) * 16) {
  //             addLink(Linkindex++, currentNode + 1, diagonalNode2 + 1, 1, 1);
  //             setTimeout(() => createMember(currentNode, diagonalNode2), 1000);
  //           }
  //         }
  //       }
  //     }
  //   }
  // }
  // // Run the setup functions
  // addJointsAndNodes();
  // addLinks();
})
