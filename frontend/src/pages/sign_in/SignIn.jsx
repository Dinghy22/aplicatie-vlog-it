export default function SignInPage(){
    return(
        <div className = "signin-page">
            <div className = "signin-container">
                <div className="title-wrapper">
                <p>Bine ai venit, influencer IT!</p>
                </div>
                <div className="inputs-wrapper">
                <InputObraznic text={'E-mail'} image={mailImage} setThing={setRememberPhon}/>
                <InputObraznic text={'Password'} image={lockImage} setThing={setRememberPhon}/>
            </div>
            <div className="button-wrapper">
                <button
            
                >
                    Log In
                </button>
            </div>
        </div>
    </div>

            

        
    )
}