import { Link } from "react-router-dom";
import Swal from "sweetalert2";


const CoffeeCard = ({ coffee, coffees, setCoffees }) => {

    const { _id, name, quantity, supplier, taste, category, details, photo } = coffee;

    const handleDelete = _id => {
        console.log(_id);

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {

            if (result.isConfirmed) {

                fetch(`http://localhost:5000/coffee/${_id}`, {
                    method: 'DELETE'
                })
                .then(res => res.json())
                .then(data => {
                    console.log(data);
                    if (data.deletedCount > 0) {
                        Swal.fire({
                        title: "Deleted!",
                        text: "Your Coffee has been deleted.",
                        icon: "success"
                        });
                        const remaining = coffees.filter(cof => cof._id !== _id);
                        setCoffees(remaining);
                    }
                })
            }
        })
    }

    return (
        <div className="card card-side bg-base-300 shadow-sm">

            <div className="flex items-center w-1/3">
                <img
                    className="w-full  object-cover mx-auto"
                    src={photo}
                    alt="coffee" />
            </div>

            <div className="w-2/3 flex justify-between p-4">

                <div className="space-y-2">
                    <h2 className="card-title text-amber-800 text-xl font-bold">{name}</h2>
                    <h2><span className="font-bold">Quantity: </span>{category}</h2>
                    <h2><span className="font-bold">Taste: </span> {taste}</h2>
                    <h2><span className="font-bold">Supplier: </span>{supplier}</h2>
                    <h2><span className="font-bold">Quantity: </span>{quantity}</h2>
                    <h2 className="font-bold italic">{details}</h2>
                </div>

                <div className="card-actions">
                    <div className="join join-vertical space-y-4">
                        <button className="btn  join-item  btn-outline">View</button>
                        <Link to={`updateCoffee/${_id}`}>
                        <button className="btn  join-item btn-outline">Edit</button>
                        </Link>
                        <button
                            onClick={() => handleDelete(_id)}
                            className="btn  join-item btn-outline btn-error">X</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoffeeCard;