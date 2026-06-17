import Layer2 from "./Layer2";
function Layer3(props){
    return(
        <div class="bg-warning p-4">
            <h1>This is Layer 3 -{props.name}</h1>
            <Layer2 name="rr"/>
        </div>
    )
}
export default Layer3;