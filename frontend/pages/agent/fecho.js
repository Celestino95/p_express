$(document).ready(function(){

    $(".div_fecho").html(`

          <main class="flex-grow-1 overflow-auto px-4 " style="margin-top: 50px;">

                <!-- Resumo -->
                <section class="mb-4 summary p-3">
                    <h2 class="mb-3 fs-5 fw-bold ">Resumo das Operações</h2>

                    <div class="rounded p-3 resumo-box">
                    <div class="d-flex justify-content-between mb-2 small">
                        <span class="">Levantamentos</span>
                        <span class="fw-medium">Kz 1.250,00</span>
                    </div>

                    <div class="d-flex justify-content-between mb-2 small">
                        <span class="">Depósitos</span>
                        <span class="fw-medium">Kz 850,00</span>
                    </div>

                    <div class="d-flex justify-content-between small">
                        <span class="">Total de Transações</span>
                        <span class="fw-medium">25</span>
                    </div>
                    </div>
                </section>

                <!-- Saldo -->
                <section class="mb-4 text-center summary p-2">
                    <h2 class="mb-2 fs-5 fw-bold">Saldo Final</h2>
                    <p class="fs-3 fw-bold text-orange">Kz 2.100,00</p>
                </section>

                <!-- Transferência -->
                <section class="mb-5">
                    <h2 class="mb-3 fs-5 fw-bold">Transferência</h2>

                    <div class="mb-3">
                    <label class="form-label small">IBAN ou Telefone</label>
                    <input type="text" class="form-control input-custom">
                    </div>

                    <div class="mb-3">
                    <label class="form-label small ">Nome do Titular</label>
                    <input type="text" class="form-control input-custom">
                    </div>

                    <div class="row g-3">
                    <div class="col-6">
                        <label class="form-label small ">Valor Diário</label>
                        <input type="text" class="form-control input-custom" value="Kz 2.100,00">
                    </div>

                    <div class="col-6">
                        <label class="form-label small ">Carregar comprovativo</label>
                        <input type="file" class="form-control input-custom">
                    </div>
                    </div>
                </section>

                 <div>
                        <button class="btn btn-primary w-100 fw-bold btn-lg" 
                            id=""   >Confirmar</button>

                 </div>

            </main>

        
     `)
});