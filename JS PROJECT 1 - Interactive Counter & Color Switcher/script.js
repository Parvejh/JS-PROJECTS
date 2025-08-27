const plusButton = document.getElementById('plus')
const minusButton  = document.getElementById('sub')
const resetButton = document.getElementById('reset')
const step = document.getElementById('stepInput')
const output = document.getElementById('opdisplay')
const colorSwatcher = document.getElementById('colour')
const error = document.getElementById('error')

const state = load() ?? {count:1, step:1, color:'#fff'}
const stepValue = step.value

colorSwatcher.addEventListener('input',(e)=>{
    state.color = e.target.value;
    render();
})
document.addEventListener('keydown',(e)=>{
    if(e.key =='ArrowUp') increase();
    if(e.key =='ArrowDown') decrease();
    if(e.key =='r' || e.key =='0') reset();
})
plusButton.addEventListener('click',()=>increase())
minusButton.addEventListener('click',()=>decrease())
resetButton.addEventListener('click',()=>reset())


step.addEventListener('input',(e)=>{
    state.step = e.data;
    render();
})

function increase(){
    state.count+= +state.step;
    render();
}
function decrease(){
    state.count = (state.count-state.step)<0 ? 0 : state.count - state.step;
    render();
}
function reset(){
    state.count = 0
    render();
}
function save(){
    try{
        localStorage.setItem("state", JSON.stringify(state));
    }catch(err){
        console.log(err)
    }
}
function load(){
    try{    
        const raw = localStorage.getItem('state')
        return raw ? JSON.parse(raw) : null;
    }catch(e){
        console.log(e)
    }
}
function render(){
    output.innerText = state.count;
    state.step = step.value;
    document.documentElement.style.backgroundColor = state.color;
    save();
}

render();