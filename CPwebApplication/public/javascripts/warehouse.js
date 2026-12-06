var WHwindo =()=>{
    $("#bodymain").empty();
    $("#bodymain").load("HTM/warehouseIN.htm");
}

var showinputbox = ()=>{
    
    // $(".btndiv-A").css("display", "none");

    var a = $("#WHIN-P_category").val();

    if (a === "HDPE"){
        $("#WHIN-productname-div").css("display", "block");
        $("#WHIN-batchnumber-div").css("display", "block");
        $("#WHIN-lotnumber-div").css("display", "block");
        $("#WHIN-resin-div").css("display", "block");
        $("#WHIN-packquantity-div").css("display", "block");
        $("#WHIN-quantityperpack-div").css("display", "block");

        $("#WHIN-lable-div").css("display", "none");
        $("#WHIN-colorant-div").css("display", "none");
        $("#WHIN-bucket-div").css("display", "none");

        $("#WHIN-DMF-NONDMF-div").css("display", "block");
        $("#WHIN-unit-div").css("display", "block");
        $("#WHIN-Date-div").css("display", "block");

        $("#WHIN-venderanme-div").css("display", "block");
        $("#WHIN-venderaddress-div").css("display", "block");
        $("#WHIN-Manufacturer-div").css("display", "block");
        $("#WHIN-Manufactureraddress-div").css("display", "block");

        $(".btndiv").css("display", "block");
    } else if ( a === "Colorant"){
        $("#WHIN-productname-div").css("display", "block");
        $("#WHIN-batchnumber-div").css("display", "block");
        $("#WHIN-lotnumber-div").css("display", "block");
        $("#WHIN-colorant-div").css("display", "block");
        $("#WHIN-packquantity-div").css("display", "block");
        $("#WHIN-quantityperpack-div").css("display", "block");

        $("#WHIN-lable-div").css("display", "none");
        $("#WHIN-resin-div").css("display", "none");
        $("#WHIN-bucket-div").css("display", "none");

        $("#WHIN-DMF-NONDMF-div").css("display", "block");
        $("#WHIN-unit-div").css("display", "block");
        $("#WHIN-Date-div").css("display", "block");
        $(".btndiv").css("display", "block");
        $("#WHIN-venderanme-div").css("display", "block");
         $("#WHIN-venderaddress-div").css("display", "block");
         $("#WHIN-Manufacturer-div").css("display", "block");
         $("#WHIN-Manufactureraddress-div").css("display", "block");
    }else if ( a === "PP"){
        $("#WHIN-productname-div").css("display", "block");
        $("#WHIN-batchnumber-div").css("display", "block");
        $("#WHIN-lotnumber-div").css("display", "block");
        $("#WHIN-resin-div").css("display", "block");
        $("#WHIN-packquantity-div").css("display", "block");
        $("#WHIN-quantityperpack-div").css("display", "block");

        $("#WHIN-colorant-div").css("display", "none");
        $("#WHIN-lable-div").css("display", "none");
        $("#WHIN-bucket-div").css("display", "none");

        $("#WHIN-DMF-NONDMF-div").css("display", "block");
        $("#WHIN-unit-div").css("display", "block");
        $("#WHIN-Date-div").css("display", "block");
        $(".btndiv").css("display", "block");
        $("#WHIN-venderanme-div").css("display", "block");
        $("#WHIN-venderaddress-div").css("display", "block");
        $("#WHIN-Manufacturer-div").css("display", "block");
        $("#WHIN-Manufactureraddress-div").css("display", "block");
    }else if ( a === "LDPE"){
        $("#WHIN-productname-div").css("display", "block");
        $("#WHIN-batchnumber-div").css("display", "block");
        $("#WHIN-lotnumber-div").css("display", "block");
        $("#WHIN-resin-div").css("display", "block");
        $("#WHIN-packquantity-div").css("display", "block");
        $("#WHIN-quantityperpack-div").css("display", "block");

        $("#WHIN-lable-div").css("display", "none");
        $("#WHIN-colorant-div").css("display", "none");
        $("#WHIN-bucket-div").css("display", "none");

        $("#WHIN-DMF-NONDMF-div").css("display", "block");
        $("#WHIN-unit-div").css("display", "block");
        $("#WHIN-Date-div").css("display", "block");
        $(".btndiv").css("display", "block");
        $("#WHIN-venderanme-div").css("display", "block");
         $("#WHIN-venderaddress-div").css("display", "block");
         $("#WHIN-Manufacturer-div").css("display", "block");
         $("#WHIN-Manufactureraddress-div").css("display", "block");
    }else if ( a === "PET"){
        $("#WHIN-productname-div").css("display", "block");
        $("#WHIN-batchnumber-div").css("display", "block");
        $("#WHIN-lotnumber-div").css("display", "block");
        $("#WHIN-resin-div").css("display", "block");
        $("#WHIN-packquantity-div").css("display", "block");
        $("#WHIN-quantityperpack-div").css("display", "block");
        
        $("#WHIN-bucket-div").css("display", "none");
        $("#WHIN-colorant-div").css("display", "none");
        $("#WHIN-lable-div").css("display", "none");

        $("#WHIN-DMF-NONDMF-div").css("display", "block");
        $("#WHIN-unit-div").css("display", "block");
        $("#WHIN-Date-div").css("display", "block");
        $(".btndiv").css("display", "block");
        $("#WHIN-venderanme-div").css("display", "block");
         $("#WHIN-venderaddress-div").css("display", "block");
         $("#WHIN-Manufacturer-div").css("display", "block");
         $("#WHIN-Manufactureraddress-div").css("display", "block");
    }else if ( a === "Bucket"){
        $("#WHIN-productname-div").css("display", "block");
        $("#WHIN-batchnumber-div").css("display", "block");
        $("#WHIN-lotnumber-div").css("display", "block");
        $("#WHIN-bucket-div").css("display", "block");
        
        $("#WHIN-colorant-div").css("display", "none");
        $("#WHIN-resin-div").css("display", "none");
        $("#WHIN-lable-div").css("display", "none");
        $("#WHIN-quantityperpack-div").css("display", "none");
        $("#WHIN-packquantity-div").css("display", "none");
        
        $("#WHIN-DMF-NONDMF-div").css("display", "block");
        $("#WHIN-unit-div").css("display", "block");
        $("#WHIN-Date-div").css("display", "block");
        $(".btndiv").css("display", "block");
       
        $("#WHIN-Manufacturer-div").css("display", "block");
        $("#WHIN-Manufactureraddress-div").css("display", "block");
         
    }else if ( a === "Lable"){
        $("#WHIN-productname-div").css("display", "block");
        $("#WHIN-batchnumber-div").css("display", "block");
        $("#WHIN-lotnumber-div").css("display", "block");
        $("#WHIN-lable-div").css("display", "block");

        
        $("#WHIN-colorant-div").css("display", "none");
        $("#WHIN-resin-div").css("display", "none");
        $("#WHIN-bucket-div").css("display", "none");
        $("#WHIN-packquantity-div").css("display", "none");
        $("#WHIN-quantityperpack-div").css("display", "none");
        $("#WHIN-venderanme-div").css("display", "none");
        $("#WHIN-venderaddress-div").css("display", "none");
    
        $("#WHIN-DMF-NONDMF-div").css("display", "none");
        $("#WHIN-unit-div").css("display", "block");
        $("#WHIN-Date-div").css("display", "block");
        $(".btndiv").css("display", "block");
       
         $("#WHIN-Manufacturer-div").css("display", "block");
         $("#WHIN-Manufactureraddress-div").css("display", "block");
    }else if ( a === "LLDPE"){
        $("#WHIN-productname-div").css("display", "block");
        $("#WHIN-batchnumber-div").css("display", "block");
        $("#WHIN-lotnumber-div").css("display", "block");
        $("#WHIN-resin-div").css("display", "block");
        $("#WHIN-packquantity-div").css("display", "block");
        $("#WHIN-quantityperpack-div").css("display", "block");

        $("#WHIN-lable-div").css("display", "none");
        $("#WHIN-colorant-div").css("display", "none");
        $("#WHIN-bucket-div").css("display", "none");


        $("#WHIN-DMF-NONDMF-div").css("display", "block");
        $("#WHIN-unit-div").css("display", "block");
        $("#WHIN-Date-div").css("display", "block");
        $(".btndiv").css("display", "block");
        $("#WHIN-venderanme-div").css("display", "block");
         $("#WHIN-venderaddress-div").css("display", "block");
         $("#WHIN-Manufacturer-div").css("display", "block");
         $("#WHIN-Manufactureraddress-div").css("display", "block");
    }
}
var submitWHdata = () =>{
    var addWHdata = $("#WHIN-P_category").val();

    const WHdata = {};
    if(addWHdata === "HDPE"){    
        WHdata.productcatagory= $("#WHIN-P_category").val();
        WHdata.productname=$("#WHIN-productname").val();
        WHdata.batchnumber=$("#WHIN-batchnumber").val();
        WHdata.lotnumber=$("#WHIN-lotnumber").val();
        WHdata.resingreda=$("#WHIN-resin").val();
        WHdata.colorantgreda=$("#WHIN-colorant").val();
        WHdata.packquantity=$("#WHIN-packquantity").val();
        WHdata.kgsperpack=$("#WHIN-quantityperpack").val();
        WHdata.bucketquantity=$("#WHIN-bucket").val();
        WHdata.lablequantity=$("#WHIN-lable").val();
        WHdata.DMForNONDMF=$("#WHIN-DMF-NONDMF").val();
        WHdata.unitlocation=$("#WHIN-unit").val();
        WHdata.vendername=$("#WHIN-vendername").val();
        WHdata.venderaddress=$("#WHIN-vender-address").val();
        WHdata.manufacturername=$("#WHIN-Manufacturername").val();
        WHdata.Manufactureraddress=$("#WHIN-Manufacturer-address").val();
        WHdata.entrydate=$("#WHIN-Date").val();
        
    } else if(addWHdata === "LDPE"){
        WHdata.productcatagory= $("#WHIN-P_category").val();
        WHdata.productname=$("#WHIN-productname").val();
        WHdata.batchnumber=$("#WHIN-batchnumber").val();
        WHdata.lotnumber=$("#WHIN-lotnumber").val();
        WHdata.resingreda=$("#WHIN-resin").val();
        WHdata.colorantgreda=$("#WHIN-colorant").val();
        WHdata.packquantity=$("#WHIN-packquantity").val();
        WHdata.kgsperpack=$("#WHIN-quantityperpack").val();
        WHdata.bucketquantity=$("#WHIN-bucket").val();
        WHdata.lablequantity=$("#WHIN-lable").val();
        WHdata.DMForNONDMF=$("#WHIN-DMF-NONDMF").val();
        WHdata.unitlocation=$("#WHIN-unit").val();
        WHdata.vendername=$("#WHIN-vendername").val();
        WHdata.venderaddress=$("#WHIN-vender-address").val();
        WHdata.manufacturername=$("#WHIN-Manufacturername").val();
        WHdata.Manufactureraddress=$("#WHIN-Manufacturer-address").val();
        WHdata.entrydate=$("#WHIN-Date").val();
    }else if(addWHdata === "Colorant"){
        WHdata.productcatagory= $("#WHIN-P_category").val();
        WHdata.productname=$("#WHIN-productname").val();
        WHdata.batchnumber=$("#WHIN-batchnumber").val();
        WHdata.lotnumber=$("#WHIN-lotnumber").val();
        WHdata.resingreda=$("#WHIN-resin").val();
        WHdata.colorantgreda=$("#WHIN-colorant").val();
        WHdata.packquantity=$("#WHIN-packquantity").val();
        WHdata.kgsperpack=$("#WHIN-quantityperpack").val();
        WHdata.bucketquantity=$("#WHIN-bucket").val();
        WHdata.lablequantity=$("#WHIN-lable").val();
        WHdata.DMForNONDMF=$("#WHIN-DMF-NONDMF").val();
        WHdata.unitlocation=$("#WHIN-unit").val();
        WHdata.vendername=$("#WHIN-vendername").val();
        WHdata.venderaddress=$("#WHIN-vender-address").val();
        WHdata.manufacturername=$("#WHIN-Manufacturername").val();
        WHdata.Manufactureraddress=$("#WHIN-Manufacturer-address").val();
        WHdata.entrydate=$("#WHIN-Date").val();
    }else if(addWHdata === "PP"){
        WHdata.productcatagory= $("#WHIN-P_category").val();
        WHdata.productname=$("#WHIN-productname").val();
        WHdata.batchnumber=$("#WHIN-batchnumber").val();
        WHdata.lotnumber=$("#WHIN-lotnumber").val();
        WHdata.resingreda=$("#WHIN-resin").val();
        WHdata.colorantgreda=$("#WHIN-colorant").val();
        WHdata.packquantity=$("#WHIN-packquantity").val();
        WHdata.kgsperpack=$("#WHIN-quantityperpack").val();
        WHdata.bucketquantity=$("#WHIN-bucket").val();
        WHdata.lablequantity=$("#WHIN-lable").val();
        WHdata.DMForNONDMF=$("#WHIN-DMF-NONDMF").val();
        WHdata.unitlocation=$("#WHIN-unit").val();
        WHdata.vendername=$("#WHIN-vendername").val();
        WHdata.venderaddress=$("#WHIN-vender-address").val();
        WHdata.manufacturername=$("#WHIN-Manufacturername").val();
        WHdata.Manufactureraddress=$("#WHIN-Manufacturer-address").val();
        WHdata.entrydate=$("#WHIN-Date").val();
    }else if(addWHdata === "LLDPE"){
        WHdata.productcatagory= $("#WHIN-P_category").val();
        WHdata.productname=$("#WHIN-productname").val();
        WHdata.batchnumber=$("#WHIN-batchnumber").val();
        WHdata.lotnumber=$("#WHIN-lotnumber").val();
        WHdata.resingreda=$("#WHIN-resin").val();
        WHdata.colorantgreda=$("#WHIN-colorant").val();
        WHdata.packquantity=$("#WHIN-packquantity").val();
        WHdata.kgsperpack=$("#WHIN-quantityperpack").val();
        WHdata.bucketquantity=$("#WHIN-bucket").val();
        WHdata.lablequantity=$("#WHIN-lable").val();
        WHdata.DMForNONDMF=$("#WHIN-DMF-NONDMF").val();
        WHdata.unitlocation=$("#WHIN-unit").val();
        WHdata.vendername=$("#WHIN-vendername").val();
        WHdata.venderaddress=$("#WHIN-vender-address").val();
        WHdata.manufacturername=$("#WHIN-Manufacturername").val();
        WHdata.Manufactureraddress=$("#WHIN-Manufacturer-address").val();
        WHdata.entrydate=$("#WHIN-Date").val();
    }else if(addWHdata === "PET"){
        WHdata.productcatagory= $("#WHIN-P_category").val();
        WHdata.productname=$("#WHIN-productname").val();
        WHdata.batchnumber=$("#WHIN-batchnumber").val();
        WHdata.lotnumber=$("#WHIN-lotnumber").val();
        WHdata.resingreda=$("#WHIN-resin").val();
        WHdata.colorantgreda=$("#WHIN-colorant").val();
        WHdata.packquantity=$("#WHIN-packquantity").val();
        WHdata.kgsperpack=$("#WHIN-quantityperpack").val();
        WHdata.bucketquantity=$("#WHIN-bucket").val();
        WHdata.lablequantity=$("#WHIN-lable").val();
        WHdata.DMForNONDMF=$("#WHIN-DMF-NONDMF").val();
        WHdata.unitlocation=$("#WHIN-unit").val();
        WHdata.vendername=$("#WHIN-vendername").val();
        WHdata.venderaddress=$("#WHIN-vender-address").val();
        WHdata.manufacturername=$("#WHIN-Manufacturername").val();
        WHdata.Manufactureraddress=$("#WHIN-Manufacturer-address").val();
        WHdata.entrydate=$("#WHIN-Date").val();
    }else if(addWHdata === "Bucket"){
        WHdata.productcatagory= $("#WHIN-P_category").val();
        WHdata.productname=$("#WHIN-productname").val();
        WHdata.batchnumber=$("#WHIN-batchnumber").val();
        WHdata.lotnumber=$("#WHIN-lotnumber").val();
        WHdata.resingreda=$("#WHIN-resin").val();
        WHdata.colorantgreda=$("#WHIN-colorant").val();
        WHdata.packquantity=$("#WHIN-packquantity").val();
        WHdata.kgsperpack=$("#WHIN-quantityperpack").val();
        WHdata.bucketquantity=$("#WHIN-bucket").val();
        WHdata.lablequantity=$("#WHIN-lable").val();
        WHdata.DMForNONDMF=$("#WHIN-DMF-NONDMF").val();
        WHdata.unitlocation=$("#WHIN-unit").val();
        WHdata.vendername=$("#WHIN-vendername").val();
        WHdata.venderaddress=$("#WHIN-vender-address").val();
        WHdata.manufacturername=$("#WHIN-Manufacturername").val();
        WHdata.Manufactureraddress=$("#WHIN-Manufacturer-address").val();
        WHdata.entrydate=$("#WHIN-Date").val();
    }else if(addWHdata === "Lable"){
        WHdata.productcatagory= $("#WHIN-P_category").val();
        WHdata.productname=$("#WHIN-productname").val();
        WHdata.batchnumber=$("#WHIN-batchnumber").val();
        WHdata.lotnumber=$("#WHIN-lotnumber").val();
        WHdata.resingreda=$("#WHIN-resin").val();
        WHdata.colorantgreda=$("#WHIN-colorant").val();
        WHdata.packquantity=$("#WHIN-packquantity").val();
        WHdata.kgsperpack=$("#WHIN-quantityperpack").val();
        WHdata.bucketquantity=$("#WHIN-bucket").val();
        WHdata.lablequantity=$("#WHIN-lable").val();
        WHdata.DMForNONDMF=$("#WHIN-DMF-NONDMF").val();
        WHdata.unitlocation=$("#WHIN-unit").val();
        WHdata.vendername=$("#WHIN-vendername").val();
        WHdata.venderaddress=$("#WHIN-vender-address").val();
        WHdata.manufacturername=$("#WHIN-Manufacturername").val();
        WHdata.Manufactureraddress=$("#WHIN-Manufacturer-address").val();
        WHdata.entrydate=$("#WHIN-Date").val();
    };

        console.log(WHdata);
        var warehouseURL= '/add/warehouse/data';
    axios.post(warehouseURL,WHdata).then((result)=>{

    }).catch((err)=>{

    })

};