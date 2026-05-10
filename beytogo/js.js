// 1. Setup Engine & Renderer
const { Engine, Render, Runner, Bodies, Composite, Body, Events } = Matter;

const engine = Engine.create();
const world = engine.world;
// No gravity because it's a top-down view
engine.gravity.y = 0;

const render = Render.create({
    element: document.body,
    engine: engine,
    options: { width: 800, height: 600, wireframes: false }
});

Render.run(render);
Runner.run(Runner.create(), engine);

// 2. Create the Beystadium (Circular boundary)
const stadium = Bodies.circle(400, 300, 280, {
    isStatic: true,
    render: { fillStyle: '#222', strokeStyle: '#555', lineWidth: 10 }
});

// 3. Beyblade Constructor Logic
function createBey(x, y, color, speed) {
    const bey = Bodies.circle(x, y, 25, {
        restitution: 0.8, // Bounciness (Knockback)
        frictionAir: 0.02, // Stamina loss over time
        render: { fillStyle: color }
    });

    // Initial Spin (Angular Momentum)
    Body.setAngularVelocity(bey, speed);
    return bey;
}

const playerBey = createBey(350, 300, '#3498db', 0.5);
const enemyBey = createBey(450, 300, '#e74c3c', -0.5);

Composite.add(world, [stadium, playerBey, enemyBey]);

// 4. Game Loop: Check for "Burst" or Out of Bounds
Events.on(engine, 'afterUpdate', () => {
    [playerBey, enemyBey].forEach(bey => {
        // If spin stops, the Bey "loses"
        if (Math.abs(bey.angularVelocity) < 0.01) {
            console.log("Stamina Finished!");
            bey.render.opacity = 0.5;
        }

        // Simple KO check: If distance from center > 280
        const dist = Math.hypot(bey.position.x - 400, bey.position.y - 300);
        if (dist > 280) {
            console.log("Stadium Out!");
        }
    });
});