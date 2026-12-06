import { SplineCurve } from '../src/extras/curves/SplineCurve.js';
import { Vector2 } from '../src/math/Vector2.js';
import { CubicInterpolant } from '../src/math/interpolants/CubicInterpolant.js';

const pts = [
	new Vector2( 0, 0 ),
	new Vector2( 1, 0 ),
	new Vector2( 2, 1 ),
	new Vector2( 3, 0 )
];
const curve = new SplineCurve( pts );
for ( const t of [ 0, 1 / 6, 0.5, 5 / 6, 1 ] ) {

	const p = curve.getPoint( t );
	console.log( 's', t.toFixed( 4 ), p.x.toFixed( 4 ), p.y.toFixed( 4 ) );

}
const times = new Float64Array( [ 0, 1, 2, 3 ] );
const values = new Float64Array( [ 0, 0, 1, 0, 2, 1, 3, 0 ] );
const track = new CubicInterpolant( times, values, 2, new Float64Array( 2 ) );
for ( const t of [ 0, 0.5, 1, 1.5, 2, 2.5, 3 ] ) {

	const r = track.evaluate( t );
	console.log( 't', t.toFixed( 4 ), r[ 0 ].toFixed( 4 ), r[ 1 ].toFixed( 4 ) );

}
