$(document).ready(function(){

    $(".div_deposito").html(`
        
               
            <main class="px-4 py-2">


                            <div id="carouselExampleInterval" class="carousel slide" data-bs-ride="carousel" style="margin-top: -50px!important">
                                    <div class="carousel-inner">

                                        <div class="carousel-item active" data-bs-interval="10000">
                                           <img src="public/img/standard.png" class="d-block w-100 carousel-img" alt="">
                                        </div>

                                        <div class="carousel-item" data-bs-interval="2000">
                                           <img src="public/img/atlantico.png" class="d-block w-100 carousel-img" alt="">
                                        </div>

                                        <div class="carousel-item">
                                           <img src="public/img/BFA.png" class="d-block w-100 carousel-img" alt="">
                                        </div>

                                        <div class="carousel-item">
                                           <img src="public/img/BAI.png" class="d-block w-100 carousel-img" alt="">
                                        </div>

                                    </div>

                                    <button class="carousel-control-prev text-bg-dark" type="button"
                                            data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
                                        <span class="carousel-control-prev-icon text-primary"></span>
                                    </button>

                                    <button class="carousel-control-next text-bg-dark" type="button"
                                            data-bs-target="#carouselExampleInterval" data-bs-slide="next">
                                        <span class="carousel-control-next-icon"></span>
                                    </button>
                            </div>

                  
                        <!-- Método -->
                        <h2 class="fw-bold fs-4 mb-3 py-2">Método de Identificação</h2>

                        <div class="container text-center">
                                <div class="row g-3 menu_deposito">

                                    <div class="col-6">
                                    <input type="radio" class="btn-check" checked name="menu1" id="menu11" autocomplete="off">
                                    <label class="card-btn w-100 d-flex flex-column justify-content-center align-items-center"
                                            for="menu11">
                                        <div class="icon-circle"><i class="bi bi-person-badge"></i></div>
                                        <strong>Bilhete</strong>
                                    </label>
                                    </div>

                                    <div class="col-6">
                                    <input type="radio" class="btn-check" name="menu1" id="menu41" autocomplete="off">
                                    <label class="card-btn w-100 d-flex flex-column justify-content-center align-items-center"
                                            for="menu41">
                                        <div class="icon-circle"><i class="bi bi-fingerprint"></i></div>
                                        <strong>Impressão</strong>
                                    </label>
                                    </div>

                                </div>
                        </div>







                        <h2 class="fw-bold fs-4 mb-3 py-2">Dados da conta</h2>

                         <div class="mb-4">

                              <div class="input-group mb-3">
                                <span class="input-group-text " id="basic-addon1" style="color: var(--brand-color)!important"><i class="bi bi-person"></i></span>
                                <input type="text" class="form-control input-custom" placeholder="Nome" aria-label="Username" aria-describedby="basic-addon1">
                             </div>

                              <div class="input-group mb-3">
                                <span class="input-group-text " id="basic-addon1"  style="color: var(--brand-color)!important"><i class="bi bi-telephone-fill"></i></span>
                                <input type="text" class="form-control input-custom" maxLength='9' placeholder="Telefone" aria-label="Username" aria-describedby="basic-addon1">
                             </div>

                             <div class="input-group mb-3">
                                <span class="input-group-text " id="basic-addon1"  style="color: var(--brand-color)!important"><i class="bi bi-123"></i></span>
                                <input type="text" class="form-control input-custom" maxLength='21' placeholder="IBAN" aria-label="Username" aria-describedby="basic-addon1">
                             </div>


                             <div class="input-group mb-3">
                                <span class="input-group-text bg-light border-end-0 fw-bold " id="basic-addon1" style="color: var(--brand-color)!important">Kz</span>
                                <input type="text" class="form-control input-custom" placeholder="Valor a depositar" readonly aria-label="Username" aria-describedby="basic-addon1">
                             </div>

                            <div>
                                <button class="btn btn-primary w-100 fw-bold btn-lg" 
                                  id="btnConfirmar1"   >Confirmar</button>

                            </div>

                          
                         </div>

                 </main>



                            <div id="progressOverlay1" class="d-none progressOverlay">
                                <div class="spinner-border" role="status"></div>
                            </div>




                 <!-- Modal Comprovativo -->
                 <div
                    class="modal fade"
                    id="modalComprovativo1"
                    tabindex="-1"
                    aria-labelledby="exampleModalLabel"
                    aria-hidden="true"
                    >
                    <div class="modal-dialog modal-fullscreen">
                        <div class="modal-content">
                        <div class="modal-header">
                           
                        </div>
                        <div class="modal-body">
                        
                             <div class="container py-4">

                                    <div class="card mx-auto shadow-sm" style="max-width:420px">
                                        <div class="card-body">

                                        <!-- Logo / Nome -->
                                        <div class="text-center mb-3">
                                            <h5 class="fw-bold mb-0">PontoExpress</h5>
                                            <small class="text-muted">Comprovativo de Depósito</small>
                                        </div>

                                        <hr>

                                        <!-- Valor -->
                                        <div class="text-center mb-3">
                                            <h2 class="fw-bold text-primary">AOA 75.000</h2>
                                            <span class="badge bg-success-subtle text-success">
                                            <i class="bi bi-check-circle"></i> Depósito Confirmado
                                            </span>
                                        </div>

                                        <hr>

                                        <!-- Dados do Cliente -->
                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Cliente</div>
                                            <div class="col-6 text-end fw-semibold">Maria João</div>
                                        </div>

                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Telefone</div>
                                            <div class="col-6 text-end fw-semibold">+244 934 111 222</div>
                                        </div>

                                        <!-- Dados do Depósito -->
                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Valor Depositado</div>
                                            <div class="col-6 text-end fw-bold">AOA 75.000</div>
                                        </div>

                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Taxa</div>
                                            <div class="col-6 text-end fw-semibold text-success">AOA 0</div>
                                        </div>

                                        <hr>

                                        <!-- Dados do Agente -->
                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Agente</div>
                                            <div class="col-6 text-end fw-semibold">Mercado Central</div>
                                        </div>

                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Data & Hora</div>
                                            <div class="col-6 text-end fw-semibold">30/12/2025 16:10</div>
                                        </div>

                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Referência</div>
                                            <div class="col-6 text-end fw-semibold">PX-DEP-78412</div>
                                        </div>

                                        <hr>

                                        <!-- Footer -->
                                        <div class="text-center text-muted">
                                            <small>Este valor foi creditado na conta do cliente</small><br>
                                            <small>PontoExpress © 2025</small>
                                        </div>

                                        </div>
                                    </div>

                             </div>

                        
                         </div>
                            <div class="modal-footer d-flex justify-content-center gap-2">
                                <button type="button"
                                        class="btn btn-secondary flex-fill btn-lg"
                                        data-bs-dismiss="modal">
                                    Cancelar
                                </button>

                                <button type="button"
                                        class="btn btn-primary flex-fill btn-lg">
                                    Finalizar
                                </button>
                          </div>
                  </div>
                </div>
             </div>
        
        
        `)






           $(function () {

            $('#btnConfirmar1').on('click', function () {

            // mostrar progress
            $('#progressOverlay1').removeClass('d-none');

            // simular requisição (trocar por AJAX real)
            setTimeout(function () {

                // esconder progress
                $('#progressOverlay1').addClass('d-none');

                // abrir modal do comprovativo
                $('#modalComprovativo1').modal('show');

            }, 2500);

            });

        });


})