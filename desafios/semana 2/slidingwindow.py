def maior_soma_janela(nums, k):
    soma_atual = sum(nums[:k])      # soma os primeiros k elementos
    maior_soma = soma_atual

    for i in range(k, len(nums)):
        soma_atual = soma_atual + nums[i] - nums[i - k]  # desliza a janela
        maior_soma = max(maior_soma, soma_atual)

    return maior_soma

minha_lista = [2, 1, 5, 1, 3, 2]
k = 3

print(maior_soma_janela(minha_lista, k))