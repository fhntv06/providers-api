import { Component } from 'react'

export class DraggableList extends Component {
    state = {
        items: ["👻 Ghost", "🦄 Unicorn", "🥑 Avocado", "❤️ Hearth"]
    };

    onDragStart = (event, index) => {
        this.draggedItem = this.state.items[index];

        event.dataTransfer.setDragImage(event.target.parentNode, 20, 20);
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/html", event.target.parentNode);
    };

    onDragOver = index => {
        const { items } = this.state;
        const hoveredItem = items[index];

        if (this.draggedItem === hoveredItem) {
            return;
        }

        const filteredItems = items.filter(item => item !== this.draggedItem);

        filteredItems.splice(index, 0, this.draggedItem);

        this.setState({ items: filteredItems });
    };

    onDragEnd = () => {
        this.draggedIdx = null;
    };

    render() {
        const { items } = this.state;
        return (
            <div className="draggableList">
                <main>
                    <ul>
                        {items.map((item, index) => (
                            <li key={item} onDragOver={() => this.onDragOver(index)}>
                                <div
                                    className="handle"
                                    draggable
                                    onDragStart={event => this.onDragStart(event, index)}
                                    onDragEnd={this.onDragEnd}
                                >
                                    <div className="handle-content">=</div>
                                </div>
                                <span className="content">{item}</span>
                            </li>
                        ))}
                    </ul>
                </main>
            </div>
        );
    }
}
