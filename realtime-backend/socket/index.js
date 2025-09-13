module.exports = ( io, db ) => {
    const orderColl = db.collection( 'orders' );
    const changeStream = orderColl.watch( [], { fullDocument: 'updateLookup' } );

    changeStream.on( 'change', change => {
        let payload = { operationType: change.operationType };
        if ( change.operationType === 'delete' ) {
            payload.documentKey = change.documentKey;
        } else {
            payload.fullDocument = change.fullDocument;
        }
        io.emit( 'orders_change', payload );
    });

    changeStream.on( 'error', err => {
        console.error( 'Change stream error', err );
    });
};