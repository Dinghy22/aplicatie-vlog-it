import "./input.css"
export default function InputObraznic(props){

    const {value, text,type, image, setThing} = props;


    const handleChange = (e) => {
        setThing(e.target.value);
    }
    return(
    <div className="input-wrapper">
        {image && <img src={image} alt="" />}
        <input type={type} value={value} placeholder={text} onChange={handleChange}></input>
    </div>
    )
}