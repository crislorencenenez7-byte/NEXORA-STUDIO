#include <SDL.h>
#include <GLES3/gl3.h>

#include "imgui.h"
#include "imgui_impl_sdl2.h"
#include "imgui_impl_opengl3.h"
#include "nexora/scene/Scene.hpp"

#include <iostream>
#include <vector>
#include <string>
#include <cmath>

using nexora::scene::DataModel;
using nexora::scene::SceneObject;
using nexora::scene::Vector3Value;

// Explorer, Properties and the native scripting runtime now share this model.
DataModel dataModel;
SceneObject* selected = nullptr;

const char* vertexShader = R"(
#version 300 es
precision highp float;

layout(location=0) in vec3 aPosition;

uniform float uAngle;
uniform float uAspect;

void main() {
    float c = cos(uAngle);
    float s = sin(uAngle);

    vec3 p = vec3(
        aPosition.x * c + aPosition.z * s,
        aPosition.y,
        -aPosition.x * s + aPosition.z * c
    );

    float cy = cos(uAngle * 0.7);
    float sy = sin(uAngle * 0.7);

    p = vec3(
        p.x,
        p.y * cy - p.z * sy,
        p.y * sy + p.z * cy
    );

    p.z -= 4.0;

    gl_Position = vec4(
        p.x / uAspect,
        p.y,
        -p.z * 0.2,
        -p.z
    );
}
)";

const char* fragmentShader = R"(
#version 300 es
precision mediump float;
out vec4 FragColor;

void main() {
    FragColor = vec4(0.15, 0.65, 1.0, 1.0);
}
)";

struct Vertex {
    float x, y, z;
};

const Vertex cube[] = {
    {-1,-1,1},{1,-1,1},{1,1,1},
    {-1,-1,1},{1,1,1},{-1,1,1},

    {1,-1,-1},{-1,-1,-1},{-1,1,-1},
    {1,-1,-1},{-1,1,-1},{1,1,-1},

    {-1,-1,-1},{-1,-1,1},{-1,1,1},
    {-1,-1,-1},{-1,1,1},{-1,1,-1},

    {1,-1,1},{1,-1,-1},{1,1,-1},
    {1,-1,1},{1,1,-1},{1,1,1},

    {-1,1,1},{1,1,1},{1,1,-1},
    {-1,1,1},{1,1,-1},{-1,1,-1},

    {-1,-1,-1},{1,-1,-1},{1,-1,1},
    {-1,-1,-1},{1,-1,1},{-1,-1,1}
};

GLuint compileShader(GLenum type, const char* source) {
    GLuint shader = glCreateShader(type);
    glShaderSource(shader, 1, &source, nullptr);
    glCompileShader(shader);

    GLint success = 0;
    glGetShaderiv(shader, GL_COMPILE_STATUS, &success);

    if (!success) {
        char log[1024];
        glGetShaderInfoLog(shader, 1024, nullptr, log);
        std::cerr << "Shader error: " << log << '\n';
        glDeleteShader(shader);
        return 0;
    }

    return shader;
}

GLuint createProgram() {
    GLuint vs = compileShader(GL_VERTEX_SHADER, vertexShader);
    GLuint fs = compileShader(GL_FRAGMENT_SHADER, fragmentShader);

    if (!vs || !fs) return 0;

    GLuint program = glCreateProgram();
    glAttachShader(program, vs);
    glAttachShader(program, fs);
    glLinkProgram(program);

    GLint success = 0;
    glGetProgramiv(program, GL_LINK_STATUS, &success);

    if (!success) {
        char log[1024];
        glGetProgramInfoLog(program, 1024, nullptr, log);
        std::cerr << "Link error: " << log << '\n';
        glDeleteProgram(program);
        program = 0;
    }

    glDeleteShader(vs);
    glDeleteShader(fs);
    return program;
}

void AddPart() {
    SceneObject* part = dataModel.createInstance("Part");
    if (!part) return;
    dataModel.setProperty(part, "Name", std::string("Part"));
    if (!dataModel.setParentInstance(part, dataModel.workspace())) {
        dataModel.destroy(part);
        return;
    }
    selected = part;
}

void DeleteSelected() {
    if (!selected || !dataModel.destroy(selected)) return;
    const auto children = dataModel.workspace()->children;
    selected = children.empty() ? nullptr : children.back();
}

void DrawExplorer() {
    ImGui::Text("WORKSPACE");
    ImGui::Separator();

    SceneObject* workspace = dataModel.workspace();
    if (!workspace) return;
    for (SceneObject* object : workspace->children) {
        if (!object || object->destroyed) continue;
        const std::string label = "[" + object->className + "] " + object->name;
        if (ImGui::Selectable(label.c_str(), selected == object)) selected = object;
    }

    if (ImGui::Button("+ Insert Part", ImVec2(-1, 36))) AddPart();
    if (selected && ImGui::Button("Delete Selected", ImVec2(-1, 32))) DeleteSelected();
}

void DrawProperties() {
    if (!selected || selected->destroyed) {
        ImGui::TextDisabled("No object selected");
        ImGui::Text("Insert a Part to begin.");
        return;
    }

    ImGui::Text("OBJECT: %s", selected->name.c_str());
    ImGui::TextDisabled("%s · %s", selected->className.c_str(), selected->id.c_str());
    ImGui::Separator();
    ImGui::Text("TRANSFORM");

    float position[3] = {
        static_cast<float>(selected->position.x),
        static_cast<float>(selected->position.y),
        static_cast<float>(selected->position.z)
    };
    if (ImGui::DragFloat3("Position", position, 0.1f))
        dataModel.setProperty(selected, "Position", Vector3Value{position[0], position[1], position[2]});

    float rotation[3] = {
        static_cast<float>(selected->rotation.x),
        static_cast<float>(selected->rotation.y),
        static_cast<float>(selected->rotation.z)
    };
    if (ImGui::DragFloat3("Rotation", rotation, 1.0f))
        dataModel.setProperty(selected, "Rotation", Vector3Value{rotation[0], rotation[1], rotation[2]});

    float size[3] = {
        static_cast<float>(selected->size.x),
        static_cast<float>(selected->size.y),
        static_cast<float>(selected->size.z)
    };
    if (ImGui::DragFloat3("Size", size, 0.1f))
        dataModel.setProperty(selected, "Size", Vector3Value{size[0], size[1], size[2]});

    bool anchored = selected->anchored;
    if (ImGui::Checkbox("Anchored", &anchored))
        dataModel.setProperty(selected, "Anchored", anchored);
    bool canCollide = selected->canCollide;
    if (ImGui::Checkbox("Can Collide", &canCollide))
        dataModel.setProperty(selected, "CanCollide", canCollide);
}

void DrawToolbar() {
    if (ImGui::BeginMainMenuBar()) {
        const char* tabs[] = {
            "HOME", "MODEL", "AVATAR", "TEST", "VIEW", "PLUGINS"
        };

        for (const char* tab : tabs) {
            if (ImGui::BeginMenu(tab)) {
                ImGui::TextDisabled("%s tools", tab);
                ImGui::EndMenu();
            }
            ImGui::SameLine();
        }

        ImGui::TextDisabled("NEXORA STUDIO v0.3.0");
        ImGui::EndMainMenuBar();
    }
}

int main() {
    if (SDL_Init(SDL_INIT_VIDEO) != 0) {
        std::cerr << SDL_GetError() << '\n';
        return 1;
    }

    SDL_GL_SetAttribute(
        SDL_GL_CONTEXT_PROFILE_MASK,
        SDL_GL_CONTEXT_PROFILE_ES
    );
    SDL_GL_SetAttribute(SDL_GL_CONTEXT_MAJOR_VERSION, 3);
    SDL_GL_SetAttribute(SDL_GL_CONTEXT_MINOR_VERSION, 0);
    SDL_GL_SetAttribute(SDL_GL_DEPTH_SIZE, 24);

    SDL_Window* window = SDL_CreateWindow(
        "NEXORA STUDIO v0.3.0",
        SDL_WINDOWPOS_CENTERED,
        SDL_WINDOWPOS_CENTERED,
        1280, 720,
        SDL_WINDOW_OPENGL | SDL_WINDOW_RESIZABLE | SDL_WINDOW_ALLOW_HIGHDPI
    );

    if (!window) {
        std::cerr << SDL_GetError() << '\n';
        SDL_Quit();
        return 1;
    }

    SDL_GLContext context = SDL_GL_CreateContext(window);

    if (!context) {
        std::cerr << SDL_GetError() << '\n';
        SDL_DestroyWindow(window);
        SDL_Quit();
        return 1;
    }

    SDL_GL_SetSwapInterval(1);

    IMGUI_CHECKVERSION();
    ImGui::CreateContext();

    ImGuiIO& io = ImGui::GetIO();
    io.IniFilename = nullptr;

    ImGui::StyleColorsDark();

    ImGuiStyle& style = ImGui::GetStyle();
    style.WindowRounding = 5.0f;
    style.FrameRounding = 4.0f;

    ImGui_ImplSDL2_InitForOpenGL(window, context);

    if (!ImGui_ImplOpenGL3_Init("#version 300 es")) {
        std::cerr << "ImGui OpenGL initialization failed\n";
        ImGui_ImplSDL2_Shutdown();
        ImGui::DestroyContext();
        SDL_GL_DeleteContext(context);
        SDL_DestroyWindow(window);
        SDL_Quit();
        return 1;
    }

    GLuint program = createProgram();

    if (!program) return 1;

    GLuint vao, vbo;
    glGenVertexArrays(1, &vao);
    glGenBuffers(1, &vbo);

    glBindVertexArray(vao);
    glBindBuffer(GL_ARRAY_BUFFER, vbo);
    glBufferData(GL_ARRAY_BUFFER, sizeof(cube), cube, GL_STATIC_DRAW);

    glVertexAttribPointer(
        0, 3, GL_FLOAT, GL_FALSE,
        sizeof(Vertex), nullptr
    );
    glEnableVertexAttribArray(0);
    glEnable(GL_DEPTH_TEST);

    GLint angleLocation = glGetUniformLocation(program, "uAngle");
    GLint aspectLocation = glGetUniformLocation(program, "uAspect");

    AddPart();

    bool running = true;
    float angle = 0.0f;

    while (running) {
        SDL_Event event;

        while (SDL_PollEvent(&event)) {
            ImGui_ImplSDL2_ProcessEvent(&event);

            if (event.type == SDL_QUIT)
                running = false;

            if (event.type == SDL_KEYDOWN &&
                event.key.keysym.sym == SDLK_ESCAPE)
                running = false;
        }

        ImGui_ImplOpenGL3_NewFrame();
        ImGui_ImplSDL2_NewFrame();
        ImGui::NewFrame();

        DrawToolbar();

        const float W = io.DisplaySize.x;
        const float H = io.DisplaySize.y;
        const float menuH = ImGui::GetFrameHeight();
        const float ribbonH = 82.0f;
        const float outputH = 112.0f;
        const float leftW = 205.0f;
        const float rightW = 255.0f;
        const float gap = 4.0f;

        const float contentY = menuH + ribbonH;
        const float contentH = H - contentY - outputH - gap;
        const float centerX = leftW + gap;
        const float centerW = W - leftW - rightW - gap * 2.0f;
        const float rightX = W - rightW;

        // Ribbon toolbar
        ImGui::SetNextWindowPos(ImVec2(0, menuH));
        ImGui::SetNextWindowSize(ImVec2(W, ribbonH));
        ImGui::Begin("Studio Ribbon", nullptr,
            ImGuiWindowFlags_NoTitleBar |
            ImGuiWindowFlags_NoResize |
            ImGuiWindowFlags_NoMove);

        ImGui::TextDisabled("TRANSFORM");
        ImGui::SameLine(145);
        if (ImGui::Button("Select", ImVec2(65,  30))) {}
        ImGui::SameLine();
        if (ImGui::Button("Move", ImVec2(65,  30))) {}
        ImGui::SameLine();
        if (ImGui::Button("Scale", ImVec2(65,  30))) {}
        ImGui::SameLine();
        if (ImGui::Button("Rotate", ImVec2(65,  30))) {}

        ImGui::SameLine();
        ImGui::Spacing();
        ImGui::SameLine();
        if (ImGui::Button("+ Part", ImVec2(80,  30))) AddPart();
        ImGui::SameLine();
        if (ImGui::Button("Terrain", ImVec2(80,  30))) {}
        ImGui::SameLine();
        if (ImGui::Button("Material", ImVec2(85,  30))) {}
        ImGui::SameLine();
        if (ImGui::Button("Play", ImVec2(65,  30))) {}

        ImGui::TextDisabled("HOME     MODEL     AVATAR     TEST     VIEW     PLUGINS");
        ImGui::End();

        // Toolbox panel
        ImGui::SetNextWindowPos(ImVec2(0, contentY));
        ImGui::SetNextWindowSize(ImVec2(leftW, contentH));
        ImGui::Begin("Toolbox", nullptr,
            ImGuiWindowFlags_NoResize |
            ImGuiWindowFlags_NoMove);

        ImGui::Text("ASSETS");
        ImGui::Separator();
        ImGui::TextDisabled("Search assets");
        static char search[96] = "";
        ImGui::InputText("##assetsearch", search, sizeof(search));
        ImGui::Spacing();

        if (ImGui::Button("Part", ImVec2(-1, 36))) AddPart();
        if (ImGui::Button("Block", ImVec2(-1, 36))) AddPart();
        if (ImGui::Button("Sphere", ImVec2(-1, 36))) AddPart();
        if (ImGui::Button("Cylinder", ImVec2(-1, 36))) AddPart();

        ImGui::End();

        // Central 3D scene panel
        ImGui::SetNextWindowPos(ImVec2(centerX, contentY));
        ImGui::SetNextWindowSize(ImVec2(centerW, contentH));
        ImGui::PushStyleColor(
            ImGuiCol_WindowBg, ImVec4(0.055f, 0.075f, 0.12f, 0.25f)
        );
        ImGui::Begin("3D Viewport", nullptr,
            ImGuiWindowFlags_NoResize |
            ImGuiWindowFlags_NoMove);

        ImGui::Text("SCENE VIEW");
        ImGui::SameLine();
        ImGui::TextDisabled("| OpenGL ES 3.0");
        ImGui::Separator();
        ImGui::Text("Objects: %d", dataModel.workspace() ? static_cast<int>(dataModel.workspace()->children.size()) : 0);
        ImGui::TextDisabled("NEXORA 3D workspace");
        ImGui::End();
        ImGui::PopStyleColor();

        // Explorer panel
        const float explorerH = contentH * 0.53f;

        ImGui::SetNextWindowPos(ImVec2(rightX, contentY));
        ImGui::SetNextWindowSize(ImVec2(rightW, explorerH));
        ImGui::Begin("Explorer", nullptr,
            ImGuiWindowFlags_NoResize |
            ImGuiWindowFlags_NoMove);

        ImGui::Text("WORKSPACE");
        ImGui::Separator();

        SceneObject* workspace = dataModel.workspace();
        if (workspace) {
            for (SceneObject* object : workspace->children) {
                if (!object || object->destroyed) continue;
                const std::string label = "[" + object->className + "] " + object->name;
                if (ImGui::Selectable(label.c_str(), selected == object)) selected = object;
            }
        }

        if (ImGui::Button("+ Insert Part", ImVec2(-1, 30))) AddPart();
        if (selected && ImGui::Button("Delete Selected", ImVec2(-1, 28))) DeleteSelected();

        ImGui::End();

        // Properties panel
        ImGui::SetNextWindowPos(
            ImVec2(rightX, contentY + explorerH + gap)
        );
        ImGui::SetNextWindowSize(
            ImVec2(rightW, contentH - explorerH - gap)
        );
        ImGui::Begin("Properties", nullptr,
            ImGuiWindowFlags_NoResize |
            ImGuiWindowFlags_NoMove);

        DrawProperties();
        ImGui::End();

        // Output console
        ImGui::SetNextWindowPos(ImVec2(0, H - outputH));
        ImGui::SetNextWindowSize(ImVec2(W, outputH));
        ImGui::Begin("Output", nullptr,
            ImGuiWindowFlags_NoResize |
            ImGuiWindowFlags_NoMove);

        ImGui::TextColored(
            ImVec4(0.25f, 0.85f, 0.55f, 1.0f),
            "NEXORA Engine | v0.3.0 | Ready"
        );
        ImGui::Text("Welcome to NEXORA Studio.");
        ImGui::TextDisabled("Output console initialized.");
        ImGui::End();

        ImGui::Render();

        int width, height;
        SDL_GL_GetDrawableSize(window, &width, &height);

        glViewport(0, 0, width, height);
        glClearColor(0.035f, 0.045f, 0.075f, 1.0f);
        glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);

        glUseProgram(program);
        angle += 0.012f;

        glUniform1f(angleLocation, angle);
        glUniform1f(
            aspectLocation,
            height > 0 ? (float)width / height : 1.0f
        );

        glBindVertexArray(vao);
        glDrawArrays(GL_TRIANGLES, 0, 36);

        ImGui_ImplOpenGL3_RenderDrawData(ImGui::GetDrawData());

        SDL_GL_SwapWindow(window);
    }

    glDeleteBuffers(1, &vbo);
    glDeleteVertexArrays(1, &vao);
    glDeleteProgram(program);

    ImGui_ImplOpenGL3_Shutdown();
    ImGui_ImplSDL2_Shutdown();
    ImGui::DestroyContext();

    SDL_GL_DeleteContext(context);
    SDL_DestroyWindow(window);
    SDL_Quit();

    return 0;
}
