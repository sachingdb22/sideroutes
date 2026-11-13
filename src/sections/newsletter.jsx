export default function Newsletter(){
    return(
        <section className="newsletter">
            <div className="container">
                <div className="newsletter_wrap" style={{'backgroundImage' : 'url(/newsletter.jpg)'}}>
                    <div className="wrap">
                        <div className="caption">5% OFF YOUR FIRST BOOKING</div>
                        <h2>Join the Side Routes Circle</h2>
                        <p>Insider tips, hidden gems and the occasional secret route. No spam, just good stuff.</p>
                        <form>
                            <input type="email" name="email" placeholder="Your email" />
                            <button type="submit" className="btn btn_primary">Get My 5%</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}