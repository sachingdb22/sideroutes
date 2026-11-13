export default function Why() {
    return(
        <section className="why">
            <div className="container">
                <div className="row justify-between">
                    <div className="col col-30">
                        <div className="headingwrap">
                            <h2>Why Side Routes</h2>
                            <p>A private tour isn't a smaller group<br />— it's your guide, your pace</p>
                        </div>
                    </div>
                    <div className="col col-50">
                        <div className="grid grid-2 gap-4">
                            <div className="iconbox">
                                <div className="iconwrap">
                                    <img src="/group.svg" alt="Small groups" />
                                </div>
                                <div className="content">
                                    <h4>Small groups</h4>
                                    <p>Real conversations, not a crowd following a flag.</p>
                                </div>
                            </div>
                            <div className="iconbox">
                                <div className="iconwrap">
                                    <img src="/guide.svg" alt="Local guides" />
                                </div>
                                <div className="content">
                                    <h4>Local guides</h4>
                                    <p>Storytellers who live in the city they show you.</p>
                                </div>
                            </div>
                            <div className="iconbox">
                                <div className="iconwrap">
                                    <img src="/bookings.svg" alt="Flexible Bookings" />
                                </div>
                                <div className="content">
                                    <h4>Flexible Bookings</h4>
                                    <p>Free cancellation up to 24h</p>
                                </div>
                            </div>
                            <div className="iconbox">
                                <div className="iconwrap">
                                    <img src="/route.svg" alt="More Than Tours" />
                                </div>
                                <div className="content">
                                    <h4>More Than Tours</h4>
                                    <p>Private and Custom Experiences</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>                
            </div>
        </section>
    );
}