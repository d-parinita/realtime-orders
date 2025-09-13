const Order = require( '../models/Order' );


exports.createOrder = async ( req, res ) => {
    try {
        const order = await Order.create( req.body );
        return res.status( 201 ).json( order );
    } catch ( err ) {
        return res.status( 400 ).json( { error: err.message } );
    }
};


exports.updateOrder = async ( req, res ) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { ...req.body, updated_at: new Date() },
            { new: true }
        );
        return res.json( order );
    } catch ( err ) {
        return res.status( 400 ).json( { error: err.message } );
    }
};


exports.deleteOrder = async ( req, res ) => {
    try {
        await Order.findByIdAndDelete( req.params.id );
        return res.status( 204 ).end();
    } catch ( err ) {
        return res.status( 400 ).json( { error: err.message } );
    }
};


exports.getOrders = async ( req, res ) => {
    try {
        const orders = await Order.find().sort( { updated_at: -1 } );
        return res.json( orders );
    } catch ( err ){
        return res.status( 400 ).json( { error: err.message } );
    }
};