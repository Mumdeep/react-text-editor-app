import React, {useState} from 'react'

export default function TextForm(props) {
    const[text,setText] = useState("Enter the text");
    const handleOnUpperClick=()=>{
        let newText = text.toUpperCase();
        setText(newText)
        props.showAlert("Converted to uppercase!", "success");
    }
    const handleOnLowerClick=()=>{
        let newText = text.toLowerCase();
        setText(newText)
        props.showAlert("Converted to lowercase!", "success");
    }
    const handleOnClearClick=()=>{
        let newText ="";
        setText(newText)
         props.showAlert("Text has been cleared!", "success");
    }
    const handleOnChange = (event)=>{
        setText(event.target.value);
    }
    return (
     <>
     <div className="w-50 my-3" style={{color: props.mode==='dark'?'white':'black'} }>
  <label htmlFor="text" className="form-label" >Enter the text here: </label>
  <textarea className="form-control " onChange={handleOnChange}  style={{backgroundColor: props.mode==='dark'?'#5a5c5eff':'white', color: props.mode==='dark'?'white':'black'}} value = {text} id="text" rows="5" column="5"></textarea>
  <div className = "my-3" style={{ color: props.mode==='dark'?'white':'black'}}>
  <button className="btn btn-primary mx-3" onClick ={handleOnUpperClick} >UpperCase</button>
  <button className="btn btn-primary mx-3" onClick ={handleOnLowerClick} >LowerCase</button>
  <button className="btn btn-primary mx-3" onClick ={handleOnClearClick} >Clear Text</button>
  </div>
    </div>   
    <div className="w-50 " style={{color: props.mode==='dark'?'white':'black'}}>
        <h2>Text Summary</h2>
        <p>{text.split(" ").length} words and {text.length} characters are present in the above text</p>
        <p>{0.0008* text.split(" ").length} minutes took to read the above text</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Nothing to preview!"}</p>
    </div>
  </>
  )
}
