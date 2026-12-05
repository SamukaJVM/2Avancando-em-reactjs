import { useState } from "react";

const ListRender = () => {
    const [list] = useState(["Matheus", "Pedro", "Josias"]);

    return (
        <div>
            {/* render sem key primeiramente */}
            <ul>
                {list.map((item, i) => (
                    <li>{item}</li>
                ))}
            </ul>
        </div>
    );
};

export default ListRender;