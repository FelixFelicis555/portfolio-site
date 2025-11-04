import './projects.css';

interface IProps{
    urls:string[]
}

function TechStack ({urls}:IProps){
    console.log(urls)
    return (
        <div className="techstack">
            {
                urls.map(function(val,index){
                
                    return <img  key={index} className="tech" src={`../projects/techstack/${val}`} alt=""/>
                })
            }
        </div>
    )
}

export default TechStack;