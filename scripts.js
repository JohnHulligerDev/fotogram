let imgSrc = "./assets/img/";

const myImgs = [
  "Cutest Beast base and guitar player",
  "Cutest Beast drumer, base and guitar player",
  "Cutest Beast drummer close up",
  "Cutest Beast Band shot from mixer",
  "Cutest Beast base player and singer spotlight",
  "Cutest Beast Band on stage",
  "Motorbreath gutarist",
  "Motorbreath singer singing",
  "Cutest Beast drummer",
  "Motorbreath band on stage",
  "Motorbreath singer",
  "Motorbreath on stage shot from from crowd",
];

function render() {
  let contentRef = document.getElementById("gallery");
  for (let index = 0; index < myImgs.length; index++) {
    contentRef.innerHTML += getGalleryTemplate(index);
  }
}

function getGalleryTemplate(index) {
  return ` 
<button aria-haspopup="dialog" class="gallery_button" onclick="openDialog(${[index]})"><img src="./assets/img/${myImgs[index]}.jpg" alt="${myImgs[index]}"></button>
    `;
}

function openDialog(index) {
  const contentRef = document.querySelector("main");
  contentRef.innerHTML += `
    <dialog id="dialog" closedby="any" role="dialog">
        <div class="dialog_container">
            <header class="dialog_header">
                <h3 id="dialogTitle" arialabelledby="dialogTitle"></h3>
                <nav>
                    <button id="closeButton" aria-controls="closeDialog" class="dialog_header_btn" onclick="closeDialog()">X</button>
                </nav>
            </header>
            <section id="dialogSection" class="dialog_section">
           
            </section>
            <footer class="dialog_footer">
                <nav id="previous">
                
                </nav>
                <div id="pageNumber">

                </div>
                <nav id="next">
                    
                </nav>
            </footer>
        </div>
    </dialog>`;

  const dialogRef = document.getElementById("dialog");

  const dialogTitleRef = document.getElementById("dialogTitle");
  dialogTitleRef.innerHTML = `${myImgs[index]}`;

  const dialogSectionRef = document.getElementById("dialogSection");
  dialogSectionRef.innerHTML = `<img src="./assets/img/${myImgs[index]}.jpg" alt="${myImgs[index]}"</img>`;

  const pageRef = document.getElementById("pageNumber");
  pageRef.innerHTML = `${index + 1}` + " / " + `${myImgs.length}`;

  const nextButtonRef = document.getElementById("next");
  nextButtonRef.innerHTML = `<button aria-controls="nextDialogContent" class="dialog_footer_btn" onclick="nextDialogContent(${index})"><p>→</p></button>`;

  const previousButtonRef = document.getElementById("previous");
  previousButtonRef.innerHTML = `<button aria-controls="previousDialogContent" class="dialog_footer_btn" onclick="previousDialogContent(${index})"><p>←</p></button>`;

  dialogRef.showModal();
}

function closeDialog() {
  const dialogRef = document.getElementById("dialog");
  dialogRef.close();
}


function nextDialogContent(index) {
  if (index === myImgs.length - 1) {
    const dialogTitleRef = document.getElementById("dialogTitle");
    dialogTitleRef.innerHTML = `${myImgs[(index = 0)]}`;

    const dialogSectionRef = document.getElementById("dialogSection");
    dialogSectionRef.innerHTML = `<img src="./assets/img/${myImgs[(index = 0)]}.jpg" alt="${myImgs[index =0]}"</img>`;

    const pageRef = document.getElementById("pageNumber");
    pageRef.innerHTML = `${(index = 0 + 1)}` + " / " + `${myImgs.length}`;

    const nextButtonRef = document.getElementById("next");
    nextButtonRef.innerHTML = `<button aria-controls="nextDialogContent" class="dialog_footer_btn" onclick="nextDialogContent(${(index = 0)})"><p>→</p></button>`;

    const previousButtonRef = document.getElementById("previous");
    previousButtonRef.innerHTML = `<button aria-controls="previousDialogContent" class="dialog_footer_btn" onclick="previousDialogContent(${index +1})"><p>←</p></button>`;    
  } 
  
    else {
    const dialogTitleRef = document.getElementById("dialogTitle");
    dialogTitleRef.innerHTML = `${myImgs[index + 1]}`;

    const dialogSectionRef = document.getElementById("dialogSection");
    dialogSectionRef.innerHTML = `<img src="./assets/img/${myImgs[index + 1]}.jpg" alt="${myImgs[index +1]}"</img>`;

    const pageRef = document.getElementById("pageNumber");
    pageRef.innerHTML = `${index + 2}` + " / " + `${myImgs.length}`;

    const nextButtonRef = document.getElementById("next");
    nextButtonRef.innerHTML = `<button aria-controls="nextDialogContent" class="dialog_footer_btn" onclick="nextDialogContent(${index +1})"><p>→</p></button>`;

    const previousButtonRef = document.getElementById("previous");
    previousButtonRef.innerHTML = `<button aria-controls="previousDialogContent" class="dialog_footer_btn" onclick="previousDialogContent(${index +1})"><p>←</p></button>`
  }
}


function previousDialogContent(index) {
  if (index === 0) {
    const dialogTitleRef = document.getElementById("dialogTitle");
    dialogTitleRef.innerHTML = `${myImgs[(index = myImgs.length - 1)]}`;

    const dialogSectionRef = document.getElementById("dialogSection");
    dialogSectionRef.innerHTML = `<img src="./assets/img/${myImgs[(index = myImgs.length - 1)]}.jpg" alt="${myImgs[myImgs.length - 1]}"</img>`;

    const pageRef = document.getElementById("pageNumber");
    pageRef.innerHTML =
      `${(index = myImgs.length)}` + " / " + `${myImgs.length}`;

    const previousButtonRef = document.getElementById("previous");
    previousButtonRef.innerHTML = `<button aria-controls="previousDialogContent" class="dialog_footer_btn" onclick="previousDialogContent(${(index = myImgs.length -1)})"><p>←</p></button>`;

    const nextButtonRef = document.getElementById("next");
    nextButtonRef.innerHTML = `<button aria-controls="nextDialogContent" class="dialog_footer_btn" onclick="nextDialogContent(${index -1})"><p>→</p></button>`;
  } 
  
    else {
    const dialogTitleRef = document.getElementById("dialogTitle");
    dialogTitleRef.innerHTML = `${myImgs[index - 1]}`;

    const dialogSectionRef = document.getElementById("dialogSection");
    dialogSectionRef.innerHTML = `<img src="./assets/img/${myImgs[index - 1]}.jpg" alt="${myImgs[index -1]}"</img>`;

    const pageRef = document.getElementById("pageNumber");
    pageRef.innerHTML = `${index}` + " / " + `${myImgs.length}`;

    const previousButtonRef = document.getElementById("previous");
    previousButtonRef.innerHTML = `<button aria-controls="previousDialogContent" class="dialog_footer_btn" onclick="previousDialogContent(${index -1})"><p>←</p></button>`;

    const nextButtonRef = document.getElementById("next");
    nextButtonRef.innerHTML = `<button aria-controls="nextDialogContent" class="dialog_footer_btn" onclick="nextDialogContent(${index -1})"><p>→</p></button>`;
  }
}
