import Layer1 from "./Layer1";

function Layer2(props){
    return( 
        <div class="bg-success p-4">
            <h1>This is layer 2-{props.name}</h1>
            <Layer1 name="rr"/>
        </div>
        
    )
}
export default Layer2;