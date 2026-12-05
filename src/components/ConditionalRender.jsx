const ConditionalRender = () => {
    const x = true;

    return (
        <div>
            <h3>Isso será exibido?</h3>
            {x && <p>Se x for true sim!</p>}
            {!x && <p>Se x for false sim!</p>}
           
        </div>
    );
};

export default ConditionalRender;