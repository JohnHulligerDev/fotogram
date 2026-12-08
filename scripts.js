let imgSrc = "./assets/img/"

const myImgs = ["mb_cb_01.jpg", "mb_cb_03.jpg", "mb_cb_04.jpg", "mb_cb_05.jpg", "mb_cb_06.jpg", "mb_cb_07.jpg", 
                "mb_cb_08.jpg", "mb_cb_09.jpg", "mb_cb_12.jpg", "mb_cb_23.jpg", "mb_cb_25.jpg", "mb_cb_28.jpg"];


function render(){
    let contentRef = document.getElementById('gallery');
    for (let index = 0; index < myImgs.length; index++) {
        contentRef.innerHTML += getGalleryTemplate(index);
    }
    contentRef.innerHTML+= `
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
                <nav>
                    <button aria-controls="previousDialog" class="dialog_footer_btn" onclick="previousDialog()"><p>←</p></button>
                </nav>
                <div id="pageNumber">

                </div>
                <nav>
                    <button aria-controls="nextDialog" class="dialog_footer_btn" onclick="nextDialogContent()"><p>→</p></button>
                </nav>
            </footer>
        </div>
    </dialog>`
}

function getGalleryTemplate(index){
return ` 
<button aria-haspopup="dialog" class="gallery_button" onclick="openDialog(${[index]})"><img src="./assets/img/${myImgs[index]}" alt="${myImgs[index]}"></button>
     `
        }

    function openDialog(index){
        addEventListener(onclick, openDialog, true);
        const dialogRef = document.getElementById(`dialog`)

        const dialogTitleRef = document.getElementById('dialogTitle');
        dialogTitleRef.innerHTML = `${myImgs[index]}`;

        const dialogSectionRef = document.getElementById('dialogSection');
        dialogSectionRef.innerHTML = `<img src="./assets/img/${myImgs[index]}"</img>`

        const pageRef = document.getElementById('pageNumber');
        pageRef.innerHTML = `${index +1}` +" / " +`${myImgs.length}`

        dialogRef.showModal();
        console.log(index)
        return index;

    }

    function closeDialog(){
        const dialogRef = document.getElementById('dialog');
        dialogRef.close();
    }
                    
    function nextDialogContent(index){
        //index = myImgs.indexOf(index)
        //var index = '';
        //if (index === myImgs.length -1){
        //const dialogTitleRef = document.getElementById(index);
        //dialogTitleRef.innerHTML = myImgs[index =0]

        //const dialogPageRef = document.getElementById("pageNumber" +[index]);
        //dialogPageRef.innerHTML = [index =1] +" / " +[myImgs.length];
        //}

        //else {  
        const dialogTitleRef = document.getElementById('dialogTitle');
        dialogTitleRef.innerHTML = `${myImgs[index +1]}`;

        const dialogSectionRef = document.getElementById('dialogSection');
        dialogSectionRef.innerHTML = `<img src="./assets/img/${myImgs[index +1]}"</img>`

        const pageRef = document.getElementById('pageNumber' +[index]);
        pageRef.innerHTML = `${index +2}` +" / " +`${myImgs.length}`

        console.log(index)
        return index;
    }


/*
    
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
*/
