window.onload = function () {
  const paramsStr = window.location.search;
  const params = new URLSearchParams(paramsStr);

  var story = document.getElementById("userstory");
  var locals = params.get("story");
  if (locals.length > 0) {
    story.outerText = locals;
    story.style.fontSize="40px";
  } else {
    story.outerText = "";
  }
};
