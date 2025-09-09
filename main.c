/*
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

typedef struct {
    char especie[20];
    int tamanho;
    char biomas[2][20];
    int carnivoro;
} AnimalInfo;

typedef struct {
    char especie[20];
    int qtd;
    int tamanho;
} Animal;

typedef struct {
    int numero;
    char biomas[2][20];
    int total;
    Animal animais[10];
    int qtdAnimais;
} Recinto;

Recinto recintos[5] = {
    {1, {"SAVANA", ""}, 10, {{"MACACO", 3, 1}}, 1},
    {2, {"FLORESTA", ""}, 5, {}, 0},
    {3, {"SAVANA", "RIO"}, 7, {{"GAZELA", 1, 2}}, 1},
    {4, {"RIO", ""}, 8, {}, 0},
    {5, {"SAVANA", "FLORESTA"}, 9, {{"LEAO", 1, 3}}, 1}
};

AnimalInfo listaAnimais[] = {
    {"LEAO", 3, {"SAVANA", ""}, 1},
    {"LEOPARDO", 2, {"SAVANA", ""}, 1},
    {"CROCODILO", 3, {"RIO", ""}, 1},
    {"MACACO", 1, {"SAVANA", "FLORESTA"}, 0},
    {"GAZELA", 2, {"SAVANA", ""}, 0},
    {"HIPOPOTAMO", 4, {"SAVANA", "RIO"}, 0}
};
int totalAnimais = 6;

AnimalInfo* buscarAnimalInfo(char* especie) {
    for (int i = 0; i < totalAnimais; i++) {
        if (strcmp(listaAnimais[i].especie, especie) == 0) {
            return &listaAnimais[i];
        }
    }
    return NULL;
}
void mostrarRecintosViaveis(char* especie, int qtd) {
    AnimalInfo* info = buscarAnimalInfo(especie);

    if (!info) {
        printf("Animal inválido!\n");
        return;
    }

    printf("\nRecintos viáveis para %d %s(s):\n", qtd, especie);

    for (int i = 0; i < 5; i++) {
        Recinto* r = &recintos[i];

        // Verifica bioma compatível
        int biomaOk = 0;
        for (int b = 0; b < 2; b++) {
            if (strlen(info->biomas[b]) == 0) continue;
            for (int rb = 0; rb < 2; rb++) {
                if (strlen(r->biomas[rb]) == 0) continue;
                if (strcmp(info->biomas[b], r->biomas[rb]) == 0) {
                    biomaOk = 1;
                }
            }
        }
        if (!biomaOk) continue;

        printf("Recinto %d (%s", r->numero, r->biomas[0]);
        if (strlen(r->biomas[1]) > 0) printf(" e %s", r->biomas[1]);
        printf("), total %d\n", r->total);
    }
}
int main() {
    char especie[20];
    int qtd;

    printf("Digite o animal: ");
    scanf("%s", especie);

    // Converte para MAIÚSCULO
    for (int i = 0; especie[i]; i++) {
        especie[i] = toupper((unsigned char)especie[i]);
    }

    printf("Digite a quantidade: ");
    scanf("%d", &qtd);

    mostrarRecintosViaveis(especie, qtd);

    return 0;
}

*/