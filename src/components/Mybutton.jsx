export function Mybutton({ name,text }) {
    return (
    <button onClick={() => alert ( text )}>
        { name }
    </button>
    );
}