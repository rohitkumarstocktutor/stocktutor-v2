const numberToFixed= (val:number|string, presicion:number = 2)=>{
    return Number(Number(val).toFixed(presicion))
}

export default numberToFixed