let imgSrc = "./assets/img/"

const myImgs = []
myImgs[0]= "mb_cb_01.jpg";
myImgs[1]= "mb_cb_03.jpg";
myImgs[2]= "mb_cb_04.jpg";
myImgs[3]= "mb_cb_05.jpg";
myImgs[4]= "mb_cb_06.jpg";
myImgs[5]= "mb_cb_07.jpg";
myImgs[6]= "mb_cb_08.jpg";
myImgs[7]= "mb_cb_09.jpg";
myImgs[8]= "mb_cb_12.jpg";
myImgs[9]= "mb_cb_23.jpg";
myImgs[10]= "mb_cb_25.jpg";
myImgs[11]= "mb_cb_28.jpg";


function render(){
    let contentRef = document.getElementById('gallery');
    for (let index = 0; index < myImgs.length; index++) {
        contentRef.innerHTML += getGalleryTemplate(index);
    }
}

function getGalleryTemplate(index){
return ` 
<button aria-haspopup="dialog" class="gallery_button" onclick="openDialog(${[index]})"><img src="./assets/img/${myImgs[index]}" alt="${myImgs[index]}"></button>
    <dialog closedby="any" role="dialog" id="${index}" alt="${myImgs[index]}>
        <div class="dialog_container">
            <header class="dialog_header">
                <h3 id="dialogTitle" arialabelledby="dialogTitle">${myImgs[index]}</h3>
                <nav>
                    <button id="closeButton" aria-controls="closeDialog" class="dialog_header_btn" onclick="closeDialog(${[index]}, event)">X</button>
                </nav>
            </header>
            <section id="${index}" class="dialog_section">
                <img src="./assets/img/${myImgs[index]}" alt="${myImgs[index]}">
            </section>
            <footer class="dialog_footer">
                <nav>
                    <button aria-controls="previousDialog" class="dialog_footer_btn" onclick="previousDialog(${[index]})"><p>←</p></button>
                </nav>
                    <p id="pageNumber" aria-labelledby="pageNumber" class="page_number">${index +1} / ${myImgs.length}</p>
                <nav>
                    <button aria-controls="nextDialog" class="dialog_footer_btn" onclick="nextDialog(${[index]})"><p>→</p></button>
                </nav>
            </footer>
        </div>
    </dialog> `
        }

    function openDialog(index){
        const dialogRef = document.getElementById(index)
        addEventListener(onclick, openDialog, true);
        dialogRef.showModal();
    }

    function closeDialog(index){
        const dialogRef = document.getElementById(index);
        dialogRef.close();
    }
                    
    function nextDialog(index){
        const dialogRef = document.getElementById(index +1);
        addEventListener(onclick, openDialog, true)

            if (index === myImgs.length -1){
        const dialogRef = document.getElementById(0);
        dialogRef.showModal();
        dialogRef.close()
        }

            else{;
            dialogRef.showModal()
            dialogRef.close()
            }
}
        
    function previousDialog(index){
            if (index === 0){
        const dialogRef = document.getElementById(myImgs.length -1);
        dialogRef.showModal();
        }
            
            else{
        const dialogRef = document.getElementById(index -1)
        dialogRef.showModal();
        }
    }
