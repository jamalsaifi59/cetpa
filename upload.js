function showImage_click(){
    var fileInput = document.getElementById('fileinput')
    var imgDynamic = document.getElementById('imgdynamic')
    //Code of stream to upload image into a image tag
    var reader=new FileReader();
    reader.onload=function(){
        var imgData=reader.result
        imgDynamic['src']=imgData;
    }
    reader.readAsDataURL(fileInput.files[0]);
    // when we call readAsDataUrl function on reader object  it automatic called reader
    
}