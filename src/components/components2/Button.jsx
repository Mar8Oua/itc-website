
function Button({text , color , color_text, size}){
   return(
    <button className={`btn ${color}  ${size}`}>
        {text}
    </button>
   );
}
export default Button;