import { isValidSiteURL } from "./shared/services/validation";

const ID_NAME = "show-css-outline-style";
const CSS_STYLE = "* { outline: 1px solid #F44336; }";

function toggleOutlineStyle(idName: string, cssStyle: string) {
  const head = document.querySelector("head");
  const style = document.querySelector(`style#${idName}`);
  if (head === null) {
    return;
  }
  if (style === null) {
    const newStyle = document.createElement("style");
    newStyle.appendChild(document.createTextNode(cssStyle));
    newStyle.id = idName;
    head.appendChild(newStyle);
  } else {
    head.removeChild(style);
  }
}

chrome.action.onClicked.addListener(({ id, url = "" }) => {
  if (id === undefined || !isValidSiteURL(url)) {
    return;
  }
  chrome.scripting.executeScript({
    target: { tabId: id },
    func: toggleOutlineStyle,
    args: [ID_NAME, CSS_STYLE],
  });
});
