$(document).ready(function () {
  var Mainindex=1
  var Linkindex=0
  function inputalert() {
alert("Field Error");
  }
  function addJoint(index){
    $(".Joints").append( '<div class="joint'+index+' row"><div class="col-6">\n' +
    '                <div class="row">\n' +
    '                  <div class="col-12 mb-4 font-weight-bold text-center">\n' +
    '                    Joint '+index+' Coordinate\n' +
    '                  </div>\n' +
    '                  <div class="col-md-4 mb-3">\n' +
    '                    <input type="number" data-DFX'+index+'="1" id="X'+index+'"  class="form-control" id="exampleFormControlInput1" placeholder="X">\n' +
    '\n' +
    '                  </div>\n' +
    '                  <div class="col-md-4 mb-3">\n' +
    '                    <input type="number" data-DFY'+index+'="1" id="Y'+index+'"  class="form-control" id="exampleFormControlInput1" placeholder="Y">\n' +
    '\n' +
    '                  </div>\n' +
    '                  <div class="col-md-4 mb-3">\n' +
    '                    <input type="number" data-DFZ'+index+'="1" id="Z'+index+'"  class="form-control" id="exampleFormControlInput1" placeholder="Z">\n' +
    '\n' +
    '                  </div>\n' +
    '                </div>\n' +
    '\n' +
    '              </div>\n' +
    '              <div class="col-6">\n' +
    '                <div class="row">\n' +
    '                  <div class="col-12 mb-4 d-flex justify-content-between font-weight-bold text-center">\n' +

    '                    Joint '+index+' Forces\n' +
    '<div class="form-check d-flex justify-content-center align-items-center form-check-inline">'+
  '<input class="form-check-input" type="checkbox" id="inlineCheckbox'+index+'" value="option1">'+
  '  <label class="form-check-label" for="inlineCheckbox'+index+'">Hinged</label>'+
'</div>'+
    '                  </div>\n' +
    '                  <div class="col-md-4 mb-3">\n' +
    '                    <input type="number" id="ForceX'+index+'"  class="form-control"  placeholder="Force in X Direction">\n' +
    '\n' +
    '                  </div>\n' +
    '                  <div class="col-md-4 mb-3">\n' +
    '                    <input type="number" id="ForceY'+index+'"  class="form-control" id="exampleFormControlInput1" placeholder="Force in Y Direction">\n' +
    '\n' +
    '                  </div>\n' +
    '                  <div class="col-md-4 mb-3">\n' +
    '                    <input type="number" id="ForceZ'+index+'"  class="form-control" id="exampleFormControlInput1" placeholder=" Force in Z Direction">\n' +
    '\n' +
    '                  </div>\n' +
    '                </div>\n' +
    '              \n' +
    '              </div></div>')
  }
  // ---------- Joint Fuctions ----------//
  function removeJoint(index){
$(".joint"+index).remove()
for (var i = index; i <= 0; i--) {
  if (i*(i-1)/2<Linkindex) {

    removeLink(i)
  }
}

  }
  function Checkindex(index) {
    if (index==1) {
      $(".remove-Joint").addClass("Disabled")
      $(".remove-Link").addClass("Disabled")

    }else {
      $(".remove-Joint").removeClass("Disabled")
      $(".remove-Link").removeClass("Disabled")

    }
    if (index*(index-1)/2<=Linkindex || index*(index-1)/2==0) {

      $(".add-Link").addClass("Disabled")
    }else {
      $(".add-Link").removeClass("Disabled")
    }
    if (Linkindex==0) {
        $(".remove-Link").addClass("Disabled")
    }else {
        $(".remove-Link").removeClass("Disabled")
    }
  }
  function ToggleFixed(index) {
    if ($("#inlineCheckbox"+index).is(":checked")) {
      $("#X"+index+"").attr('data-DFX'+index, '0');
      $("#Y"+index+"").attr('data-DFY'+index, '0');
      $("#Z"+index+"").attr('data-DFZ'+index, '0');
      $("#ForceX"+index+"").attr("Disabled", true);
      $("#ForceY"+index+"").attr("Disabled", true);
      $("#ForceZ"+index+"").attr("Disabled", true);

    }else {
      $("#X"+index+"").attr('data-DFX'+index, '1');
      $("#Y"+index+"").attr('data-DFY'+index, '1');
      $("#Z"+index+"").attr('data-DFZ'+index, '1');
      $("#ForceX"+index+"").attr("Disabled", false);
      $("#ForceY"+index+"").attr("Disabled", false);
      $("#ForceZ"+index+"").attr("Disabled", false);
    }
  }
  function NewCheckbox(index) {
    $(document).on("change","#inlineCheckbox"+index+"",function (e) {
      var CurrentID=$(this).attr("id")
      var CurrentIndex=CurrentID.slice(14)
    ToggleFixed(CurrentIndex)
    })
  }
//------------ Link Functions ----------//
function addLink(index) {
  $(".Links").append( '<div class="Link'+index+' row"><div class="col-6">\n' +
  '                <div class="row">\n' +
  '                  <div class="col-12 mb-4 font-weight-bold text-center">\n' +
  '                    Member '+index+' between \n' +
  '                  </div>\n' +

  '                  <div class="col-md-6 mb-3">\n' +
  '                    <input type="number" id="MemberStart'+index+'"  class="form-control" id="exampleFormControlInput1" placeholder="Joint No.">\n' +
  '\n' +
  '                  </div>\n' +
  '                  <div class="col-md-6 mb-3">\n' +
  '                    <input type="number" id="MemberEnd'+index+'"  class="form-control" id="exampleFormControlInput1" placeholder="Joint No.">\n' +
  '\n' +
  '                  </div>\n' +
  '                </div>\n' +
  '\n' +
  '              </div>\n' +
  '              <div class="col-6">\n' +
  '                <div class="row">\n' +
  '                  <div class="col-12 mb-4 d-flex justify-content-center font-weight-bold text-center">\n' +

  '                    Member '+index+' properties\n' +
  '                  </div>\n' +
  '                  <div class="col-md-6 mb-3">\n' +
  '                   <input type="number" id="Area'+index+'"  class="form-control" placeholder="Member Area">\n' +
  '\n' +
  '                  </div>\n' +
  '                  <div class="col-md-6 mb-3">\n' +
  '                   <input type="number" id="ME'+index+'"  class="form-control" placeholder="Member modulus of elasticity">\n' +
  '\n' +
  '                  </div>\n' +
  '                </div>\n' +
  '              \n' +
  '              </div></div>')
}
function removeLink(index){
$(".Link"+index).remove()
}
//----------- Checking inputs function -------//
function Checkinput() {
    var allFilled = true;

    $('input[type=number]').each(function() {

        if ($(this).val() === '' || isNaN($(this).val())) {
            allFilled = false;

            return false; // we've found an empty one, so stop iterating
        }
    });

    return allFilled;
}
function GenerateStifnessMatrices(membernumbers,Member) {
  var ALlMembersArray=[]

if (Checkinput()) {
for (var links = 1; links <= membernumbers; links++) {
  var From=$("#MemberStart"+links+"").val()
  var To=$("#MemberEnd"+links+"").val()

if (From==To) {

  inputalert()
}else {
  var StartJoint={X:$("#X"+From+"").val(),Y:$("#Y"+From+"").val(),Z:$("#Z"+From+"").val(),isFree:$("[data-DFX"+From+"]").attr("data-DFX"+From+"")}
  var EndJoint={X:$("#X"+To+"").val(),Y:$("#Y"+To+"").val(),Z:$("#Z"+To+"").val(),isFree:$("[data-DFX"+To+"]").attr("data-DFX"+To+"")}
  var Lenght=Math.sqrt(Math.pow(EndJoint.X-StartJoint.X,2)+Math.pow(EndJoint.Y-StartJoint.Y,2)+Math.pow(EndJoint.Z-StartJoint.Z,2))
  L11=(EndJoint.X-StartJoint.X)/Lenght
  L12=(EndJoint.Y-StartJoint.Y)/Lenght
  L13=(EndJoint.Z-StartJoint.Z)/Lenght


  // eval(x)
  // console.log(eval(x));
  var StifnessMatrix = [];
for(var i=0; i<=5; i++) {
    StifnessMatrix[i] = [];
    for(var j=0; j<=5; j++) {
      if (i==0) {
        if (j<3) {
          var x="L"+(i+1)+""+(j+1)

          StifnessMatrix[i][j] =L11*eval(x)*StartJoint.isFree;
        }else {
          var x="L"+(i+1)+""+(j-2)

          StifnessMatrix[i][j] = -1*L11*eval(x)*StartJoint.isFree *EndJoint.isFree;
        }
      }
      if (i==1) {
        if (j<3) {
          var x="L"+(i)+""+(j+1)

          StifnessMatrix[i][j] =L12*eval(x) *StartJoint.isFree;
        }else {
          var x="L"+(i)+""+(j-2)

          StifnessMatrix[i][j] = -1*L12*eval(x)*StartJoint.isFree *EndJoint.isFree;
        }
      }
      if (i==2) {
        if (j<3) {
          var x="L"+(i-1)+""+(j+1)

          StifnessMatrix[i][j] =L13*eval(x) *StartJoint.isFree;
        }else {
          var x="L"+(i-1)+""+(j-2)

          StifnessMatrix[i][j] = -1*L13*eval(x)*StartJoint.isFree *EndJoint.isFree;
        }
      }
      if (i==3) {
        if (j<3) {
          var x="L"+(i-2)+""+(j+1)

          StifnessMatrix[i][j] =-1*L11*eval(x)*EndJoint.isFree *StartJoint.isFree;
        }else {
          var x="L"+(i-2)+""+(j-2)

          StifnessMatrix[i][j] = L11*eval(x) *EndJoint.isFree;
        }
      }
      if (i==4) {
        if (j<3) {
          var x="L"+(i-3)+""+(j+1)

          StifnessMatrix[i][j] =-1*L12*eval(x)*EndJoint.isFree *StartJoint.isFree;
        }else {
          var x="L"+(i-3)+""+(j-2)

          StifnessMatrix[i][j] = L12*eval(x) *EndJoint.isFree;
        }
      }
      if (i==5) {
        if (j<3) {
          var x="L"+(i-4)+""+(j+1)

          StifnessMatrix[i][j] =-1*L13*eval(x)*EndJoint.isFree *StartJoint.isFree;
        }else {
          var x="L"+(i-4)+""+(j-2)

          StifnessMatrix[i][j] = L13*eval(x) *EndJoint.isFree;
        }
      }
    }
}
var Area=$("#Area"+links+"").val()
var ME=$("#ME"+links+"").val()

for(var i=0; i<=5; i++) {
    for(var j=0; j<=5; j++) {

      StifnessMatrix[i][j]=StifnessMatrix[i][j]*Area*ME/Lenght

    }
  }
  var StifnessMatrixDegreeofFreedom = [];
  for(var i=0; i<=5; i++) {
       StifnessMatrixDegreeofFreedom[i] = [];
      for(var j=0; j<=5; j++) {
        if (i==0) {
          var origin =From*3
          var dest=To*3
          if (j<3) {


            StifnessMatrixDegreeofFreedom[i][j] ="U"+(origin-3+j+1)+(origin-2);
          }else {
            var x="L"+(i+1)+""+(j-2)

            StifnessMatrixDegreeofFreedom[i][j] = "U"+(dest-3+j-2)+(origin-2);
          }
        }
        if (i==1) {
          if (j<3) {
            var x="L"+(i)+""+(j+1)

            StifnessMatrixDegreeofFreedom[i][j] ="U"+(origin-3+j+1)+(origin-1);
          }else {
            var x="L"+(i)+""+(j-2)

            StifnessMatrixDegreeofFreedom[i][j] = "U"+(dest-3+j-2)+(origin-1);
          }
        }
        if (i==2) {
          if (j<3) {
            var x="L"+(i-1)+""+(j+1)

            StifnessMatrixDegreeofFreedom[i][j] ="U"+(origin-3+j+1)+(origin);
          }else {
            var x="L"+(i-1)+""+(j-2)

            StifnessMatrixDegreeofFreedom[i][j] = "U"+(dest-3+j-2)+(origin);
          }
        }
        if (i==3) {
          if (j<3) {
            var x="L"+(i-2)+""+(j+1)

            StifnessMatrixDegreeofFreedom[i][j] ="U"+(origin-3+j+1)+(dest-2);
          }else {
            var x="L"+(i-2)+""+(j-2)

            StifnessMatrixDegreeofFreedom[i][j] = "U"+(dest-3+j-2)+(dest-2);
          }
        }
        if (i==4) {
          if (j<3) {
            var x="L"+(i-3)+""+(j+1)

            StifnessMatrixDegreeofFreedom[i][j] ="U"+(origin-3+j+1)+(dest-1);
          }else {
            var x="L"+(i-3)+""+(j-2)

            StifnessMatrixDegreeofFreedom[i][j] = "U"+(dest-3+j-2)+(dest-1);
          }
        }
        if (i==5) {
          if (j<3) {
            var x="L"+(i-4)+""+(j+1)

            StifnessMatrixDegreeofFreedom[i][j] = "U"+(origin-3+j+1)+(dest);
          }else {
            var x="L"+(i-4)+""+(j-2)

            StifnessMatrixDegreeofFreedom[i][j] = "U"+(dest-3+j-2)+(dest);
          }
        }
      }
    }
    //----------- every stifness matrix ---------//
// console.log(StifnessMatrix);
// console.log(StifnessMatrixDegreeofFreedom);
var StifnessMatrixJson = [];
for(var i=0; i<=5; i++) {
     StifnessMatrixJson[i] = {};
    for(var j=0; j<=5; j++) {
      // obj["U"+(dest-3+j-2)+(dest)] = 222;
      if (i==0) {
        var origin =From*3
        var dest=To*3
        if (j<3) {


          StifnessMatrixJson[i]["U"+(origin-2)+(origin-3+j+1)] =StifnessMatrix[i][j];
        }else {
          var x="L"+(i+1)+""+(j-2)
          StifnessMatrixJson[i]["U"+(origin-2)+(dest-3+j-2)] =StifnessMatrix[i][j];

        }
      }
      if (i==1) {
        if (j<3) {
          var x="L"+(i)+""+(j+1)
          StifnessMatrixJson[i]["U"+(origin-1)+(origin-3+j+1)] =StifnessMatrix[i][j];

        }else {
          var x="L"+(i)+""+(j-2)
          StifnessMatrixJson[i]["U"+(origin-1)+(dest-3+j-2)] =StifnessMatrix[i][j];

        }
      }
      if (i==2) {
        if (j<3) {
          var x="L"+(i-1)+""+(j+1)
          StifnessMatrixJson[i]["U"+(origin)+(origin-3+j+1)] =StifnessMatrix[i][j];

        }else {
          var x="L"+(i-1)+""+(j-2)
          StifnessMatrixJson[i]["U"+(origin)+(dest-3+j-2)] =StifnessMatrix[i][j];

        }
      }
      if (i==3) {
        if (j<3) {
          var x="L"+(i-2)+""+(j+1)
          StifnessMatrixJson[i]["U"+(dest-2)+(origin-3+j+1)] =StifnessMatrix[i][j];

        }else {
          var x="L"+(i-2)+""+(j-2)
          StifnessMatrixJson[i]["U"+(dest-2)+(dest-3+j-2)] =StifnessMatrix[i][j];

        }
      }
      if (i==4) {
        if (j<3) {
          var x="L"+(i-3)+""+(j+1)
          StifnessMatrixJson[i]["U"+(dest-1)+(origin-3+j+1)] =StifnessMatrix[i][j];

        }else {
          var x="L"+(i-3)+""+(j-2)
          StifnessMatrixJson[i]["U"+(dest-1)+(dest-3+j-2)] =StifnessMatrix[i][j];

        }
      }
      if (i==5) {
        if (j<3) {
          var x="L"+(i-4)+""+(j+1)
          StifnessMatrixJson[i]["U"+(dest)+(origin-3+j+1)] =StifnessMatrix[i][j];

        }else {
          var x="L"+(i-4)+""+(j-2)
          StifnessMatrixJson[i]["U"+(dest)+(dest-3+j-2)] =StifnessMatrix[i][j];

        }
      }
    }
  }
ALlMembersArray.push(StifnessMatrixJson)
// console.log(ALlMembersArray);
//
// console.log(ALlMembersArray[0][0]["U11"]);
// const U11 = ALlMembersArray[0].map(x => x.U11);
// console.log(U11);
}
}
return(ALlMembersArray)

}else {
  inputalert()
}
}
function overAllMatrix(matricesArray, DOF) {
  // console.log(matricesArray[0][0]["U22"]);
  // console.log(matricesArray[0].find(x => x.U11)["U11"]);
  var OverAllStifnessMatrix = [];
  for(var i=0; i<DOF*3; i++) {
       OverAllStifnessMatrix[i] = [];
      for(var j=0; j<DOF*3; j++) {
OverAllStifnessMatrix [i][j]=0
      }
    }
    // console.log(OverAllStifnessMatrix);
  for(var i=0; i<DOF*3; i++) {
       // OverAllStifnessMatrix[i] = [];
      for(var j=0; j<DOF*3; j++) {
        for (var index = 0; index < matricesArray.length; index++) {
          // console.log(matricesArray[index][j]["U"+(i)+(j)]);
//             Object.keys(matricesArray[index][i]).filter((key) => key.match("U"+(i)+(j))).forEach((key) => {
//     OverAllStifnessMatrix [i][j] +=matricesArray[index][i][key]
// });
if (matricesArray[index].find(x => x["U"+(j+1)+(i+1)])!=undefined) {
  // console.log(matricesArray[index].find(x => x["U"+(j+1)+(i+1)])["U"+(j+1)+(i+1)]);
  OverAllStifnessMatrix [i][j] += matricesArray[index].find(x => x["U"+(j+1)+(i+1)])["U"+(j+1)+(i+1)]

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
  var currentRow=0
for(var i=0; i<DOF*3; i+=3) {
  if (!$("#ForceX"+((i+3)/3)).prop('disabled')) {
    JointForceMatrix[currentRow] = [];
    JointForceMatrix[currentRow+1] = [];
    JointForceMatrix[currentRow+2] = [];
    for(var j=0; j<1; j++) {


      JointForceMatrix[currentRow][j]=$("#ForceX"+((i+3)/3)).val()
      JointForceMatrix[currentRow+1][j]=$("#ForceY"+((i+3)/3)).val()
      JointForceMatrix[currentRow+2][j]=$("#ForceZ"+((i+3)/3)).val()
    }
    currentRow+=3

  }

  }
  // console.log(JointForceMatrix);
  return JointForceMatrix
}
function ReduceMatrix(matrix,DOF) {
  const dimensions = [
      matrix.length,
      matrix.reduce((x, y) => Math.max(x, y.length), 0)
  ];

  var ReducedMatrix = [[]];
  var currentmatrixrow=0
  var currentmatrixcol=0

  for(var i=0; i<DOF*3; i++) {
    if (ReducedMatrix[currentmatrixrow].length == 0) {
    }else {
      currentmatrixrow++
      currentmatrixcol=0
      ReducedMatrix[currentmatrixrow] = [];
      // ReducedMatrix[currentmatrixrow].filter(elm => elm)

    }

      for(var j=0; j<DOF*3; j++) {
        if (matrix[i][j]!=0) {
          ReducedMatrix[currentmatrixrow][currentmatrixcol]=matrix[i][j]
          currentmatrixcol++

        }
      }
    }
    for(var z=0; z<currentmatrixrow; z++) {
    var newresult=ReducedMatrix[z].filter(elm => typeof elm=="number")


      }
// console.log(ReducedMatrix);
if (ReducedMatrix[currentmatrixrow].length == 0) {
  ReducedMatrix.pop()
}
// console.log(ReducedMatrix);

// console.log(newresult);
return ReducedMatrix

};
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
function allUMatrix(UMatrix,DOF) {
  var AllDisplacemntMatrix = [];
  var currentRow=0
for(var i=0; i<DOF*3; i+=3) {
  AllDisplacemntMatrix[i] = [];
  AllDisplacemntMatrix[i+1] = [];
  AllDisplacemntMatrix[i+2] = [];
  if (!$("#ForceX"+((i+3)/3)).prop('disabled')) {

    for(var j=0; j<1; j++) {


      AllDisplacemntMatrix[i][j]=UMatrix[currentRow][j]
      AllDisplacemntMatrix[i+1][j]=UMatrix[currentRow+1][j]
      AllDisplacemntMatrix[i+2][j]=UMatrix[currentRow+2][j]
    }
currentRow+=3
  }else {
    for(var j=0; j<1; j++) {


      AllDisplacemntMatrix[i][j]=0
      AllDisplacemntMatrix[i+1][j]=0
      AllDisplacemntMatrix[i+2][j]=0
    }
  }

  }

return AllDisplacemntMatrix
}
function GetNormalForces(UMatrix,membernumbers,Member) {
  var ALlMembersArray=[]
  $(".ForcesOutput").html('')

if (Checkinput()) {
for (var links = 1; links <= membernumbers; links++) {
  var From=$("#MemberStart"+links+"").val()
  var To=$("#MemberEnd"+links+"").val()

if (From==To) {

  inputalert()
}else {
  var StartJoint={X:$("#X"+From+"").val(),Y:$("#Y"+From+"").val(),Z:$("#Z"+From+"").val(),isFree:$("[data-DFX"+From+"]").attr("data-DFX"+From+"")}
  var EndJoint={X:$("#X"+To+"").val(),Y:$("#Y"+To+"").val(),Z:$("#Z"+To+"").val(),isFree:$("[data-DFX"+To+"]").attr("data-DFX"+To+"")}
  var Lenght=Math.sqrt(Math.pow(EndJoint.X-StartJoint.X,2)+Math.pow(EndJoint.Y-StartJoint.Y,2)+Math.pow(EndJoint.Z-StartJoint.Z,2))
  L11=(EndJoint.X-StartJoint.X)/Lenght
  L12=(EndJoint.Y-StartJoint.Y)/Lenght
  L13=(EndJoint.Z-StartJoint.Z)/Lenght
  var Area=$("#Area"+links+"").val()
  var ME=$("#ME"+links+"").val()

var memberforce=Area*ME/Lenght*(
  (UMatrix[(To*3-1)][0]-UMatrix[(From*3-1)][0])*L13+
  (UMatrix[(To*3-3)][0]-UMatrix[(From*3-3)][0])*L11+
  (UMatrix[(To*3-2)][0]-UMatrix[(From*3-2)][0])*L12

)
console.log(From +" to " +To +" = "+memberforce);
$(".ForcesOutput").append( '<div class=""><div class="col-12">\n' +
    '                <div class="row">\n' +
    '                  <div class="col-12 mb-4 font-weight-bold text-center">\n' +
    '                   Force in link '+links+' between '+From+' and '+To+' Joints is\n' +
    '                  </div>\n' +
    '                  <div class="col-md-12 mb-3">\n' +
    '                    <h4> '+memberforce+' </h4>\n' +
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
  addJoint(Mainindex)
  Checkindex(Mainindex)
NewCheckbox(Mainindex)

$(".add-Joint").on('click',function () {

  Mainindex++
  Checkindex(Mainindex)

  addJoint(Mainindex)
  NewCheckbox(Mainindex)
})


$(".remove-Joint").on('click',function () {
  removeJoint(Mainindex)
  Mainindex--
  Checkindex(Mainindex)

})

$(".add-Link").on('click',function () {

  Linkindex++
  Checkindex(Mainindex)

  addLink(Linkindex)
})

$(".remove-Link").on('click',function () {
  removeLink(Linkindex)
  Linkindex--
  Checkindex(Mainindex)

})

$(document).on("click","#Random-Val",function(){
  $("input[type=number]").each(function(index,object){
    $(object).val(Math.floor((Math.random() * 100) + 1))
  })
})

  $("#Calc").on('click',function(){
    // GenerateStifnessMatrices(Linkindex,2)
    // overAllMatrix(GenerateStifnessMatrices(Linkindex),Mainindex)
    getForces(Mainindex)
    var OVM=overAllMatrix(GenerateStifnessMatrices(Linkindex),Mainindex)
    // ReduceMatrix(OVM,Mainindex)
    //----------- Reduced Stifness Matrix ----------------//
    console.log("Reduced Stifness Matrix");
console.log(ReduceMatrix(OVM,Mainindex));
    // console.log(math.inv(overAllMatrix(GenerateStifnessMatrices(Linkindex),Mainindex)));
    console.log("Reduced Stifness Matrix inverse");
    var store=ReduceMatrix(OVM,Mainindex)
    console.log(math.inv(store));
    var mResult = multiplyMatrices(math.inv(store), getForces(Mainindex))
    //---------------
    console.log("Force Matrix");

   console.log(getForces(Mainindex));
//---------- Degree of Freedom Values --------------//
console.log("Degrees of Freedom Values");

console.log(allUMatrix(mResult,Mainindex));
    // console.table(mResult)
     /* it shows the matrix in a table */

GetNormalForces(allUMatrix(mResult,Mainindex),Linkindex,Mainindex)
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
})
