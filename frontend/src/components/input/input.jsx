import "./input.css"
export default function InputObraznic(props){

    const {value, text,type, image, setThing} = props;


    const handleChange = (e) => {
        setThing(e.target.value);
    }
    return(
    <div className="input-wrapper">
        <img src={image} />
        <input type={type} value={value} placeholder={text} onChange={handleChange}></input>
    </div>
    )
}