
#version 300 es
precision highp float;

in vec2 v_texcoord;
layout(location = 0) out vec4 fragColor;

uniform sampler2D tex;
uniform float time;

#define GLITCH_FPS 12.0

float hash(vec2 p) {
    return fract(
        sin(dot(p, vec2(127.1, 311.7)))
            * 43758.5453123
    );
}

void main() {
    vec2 uv = v_texcoord;

    // Relogio de glitch em 24 FPS
    float frame = floor(time * GLITCH_FPS);

    // Glitch horizontal por linhas
    float row = floor(uv.y * 32.0);
    float seed = hash(vec2(row, frame));

    float glitchActive = step(0.72, seed);

    float horizontal = (
        hash(vec2(row, frame + 1.0)) - 0.5
        ) * 0.12 * glitchActive;

    uv.x += horizontal;

    // Glitches em blocos
    vec2 grid = floor(uv * vec2(12.0, 8.0));

    float blockNoise = hash(grid + vec2(frame));

    float blocks = step(0.91, blockNoise);

    vec2 blockShift = vec2(
            (hash(grid + vec2(frame + 3.0)) - 0.5) * 0.16,
            (hash(grid + vec2(frame + 7.0)) - 0.5) * 0.04
        );

    vec2 blockUV = uv + blockShift * blocks;

    // Pequenos quadrados
    vec2 pixelGrid = floor(uv * vec2(90.0, 55.0));

    float pixelNoise = hash(
            pixelGrid + vec2(frame * 2.0)
        );

    float pixelGlitch = step(0.975, pixelNoise);

    blockUV.x += pixelGlitch *
            (hash(pixelGrid + vec2(2.0)) - 0.5) * 0.08;

    // Separacao RGB
    float chromatic = 0.003 + blocks * 0.025;

    float red = texture(
            tex,
            blockUV + vec2(chromatic, 0.0)
        ).r;

    float green = texture(tex, blockUV).g;

    float blue = texture(
            tex,
            blockUV - vec2(chromatic, 0.0)
        ).b;

    vec3 color = vec3(red, green, blue);

    // Duplicacao de elementos
    float duplicate = step(
            0.94,
            hash(vec2(floor(frame / 8.0), 42.0))
        );

    float duplicateOffset =
        (hash(vec2(frame, 9.0)) - 0.5) * 0.07;

    vec3 ghost = texture(
            tex,
            blockUV + vec2(duplicateOffset, 0.0)
        ).rgb;

    color = mix(color, ghost, duplicate * 0.65);

    // Fragmentos vermelhos
    vec2 redGrid = floor(uv * vec2(20.0, 12.0));

    float redBlock = step(
            0.96,
            hash(redGrid + vec2(frame + 12.0))
        );

    color.r += redBlock * 0.25;

    // Scanlines
    float scanline = sin(uv.y * 1200.0);

    color *= 0.94 + 0.06 * scanline;

    // Noise
    float noise = hash(
            floor(uv * 1000.0) + vec2(frame)
        );

    color += (noise - 0.5) * 0.045;

    // Flash vermelho
    float flash = step(
            0.985,
            hash(vec2(frame, 77.0))
        );

    color.r += flash * 0.15;
    color.g -= flash * 0.025;
    color.b -= flash * 0.08;

    fragColor = vec4(color, 1.0);
}
