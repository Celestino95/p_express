$(document).ready(function(){

    
    $(".div_levantamento").html(`
        
           
               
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
                                <div class="row g-3 menu_levantamento">

                                    <div class="col-6">
                                    <input type="radio" class="btn-check" name="menu" id="menu1" autocomplete="off">
                                    <label class="card-btn w-100 d-flex flex-column justify-content-center align-items-center"
                                            for="menu1">
                                        <div class="icon-circle"><i class="bi bi-person-badge"></i></div>
                                        <strong>Bilhete</strong>
                                    </label>
                                    </div>

                                    <div class="col-6">
                                    <input type="radio" class="btn-check" name="menu" checked id="menu2" autocomplete="off">
                                    <label class="card-btn w-100 d-flex flex-column justify-content-center align-items-center"
                                            for="menu2">
                                        <div class="icon-circle"><i class="bi bi-file-earmark"></i></div>
                                        <strong>Comprovativo</strong>
                                    </label>
                                    </div>

                                    <div class="col-6">
                                    <input type="radio" class="btn-check" name="menu" id="menu3" autocomplete="off">
                                    <label class="card-btn w-100 d-flex flex-column justify-content-center align-items-center"
                                            for="menu3">
                                        <div class="icon-circle"><i class="bi bi-credit-card"></i></div>
                                        <strong>Cartão</strong>
                                    </label>
                                    </div>

                                    <div class="col-6">
                                    <input type="radio" class="btn-check" name="menu" id="menu4" autocomplete="off">
                                    <label class="card-btn w-100 d-flex flex-column justify-content-center align-items-center"
                                            for="menu4">
                                        <div class="icon-circle"><i class="bi bi-fingerprint"></i></div>
                                        <strong>Impressão</strong>
                                    </label>
                                    </div>

                                </div>
                        </div>







                        <h2 class="fw-bold fs-4 mb-3 py-2">Dados da Transação</h2>

                         <div class="mb-4">

                              <div class="input-group mb-3">
                                <span class="input-group-text " id="basic-addon1" style="color: var(--brand-color)!important"><i class="bi bi-person"></i></span>
                                <input type="text" class="form-control input-custom" placeholder="Nome" aria-label="Username" aria-describedby="basic-addon1">
                             </div>

                             <div class="input-group mb-3">
                                <span class="input-group-text " id="basic-addon1" style="color: var(--brand-color)!important"><i class="bi bi-123"></i></span>
                                <input type="text" class="form-control input-custom" placeholder="IBAN ou Telefone" aria-label="Username" aria-describedby="basic-addon1">
                             </div>

                              <div class="input-group mb-3">
                                <span class="input-group-text " id="basic-addon1" style="color: var(--brand-color)!important"><i class="bi bi-repeat"></i></span>
                                <input type="text" class="form-control input-custom" placeholder="Número da transancção" aria-label="Username" aria-describedby="basic-addon1">
                             </div>

                             <div class="input-group mb-3 d-none">
                                <span class="input-group-text bg-light border-end-0 fw-bold " id="basic-addon1" style="color: var(--brand-color)!important">Kz</span>
                                <input type="text" class="form-control input-custom" placeholder="Valor a levantar" readonly aria-label="Username" aria-describedby="basic-addon1">
                            </div>

                            <div>
                                <button class="btn btn-primary w-100 fw-bold btn-lg" 
                                  id="btnConfirmar"   >Confirmar</button>

                            </div>

                          
                         </div>

                 </main>



                            <div id="progressOverlay" class="d-none progressOverlay">
                                <div class="spinner-border" role="status"></div>
                            </div>




                 <!-- Modal Comprovativo -->
                 <div
                    class="modal fade"
                    id="modalComprovativo"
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
                                            <small class="text-muted">Comprovativo de Levantamento</small>
                                        </div>

                                        <hr>

                                        <!-- Valor -->
                                        <div class="text-center mb-3">
                                            <h2 class="fw-bold text-success">AOA 50.000</h2>
                                            <span class="badge bg-success-subtle text-success">
                                            <i class="bi bi-check-circle"></i> Concluído
                                            </span>
                                        </div>

                                        <hr>

                                        <!-- Dados -->
                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Cliente</div>
                                            <div class="col-6 text-end fw-semibold">João Manuel</div>
                                        </div>

                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Telefone</div>
                                            <div class="col-6 text-end fw-semibold">+244 923 000 111</div>
                                        </div>

                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Taxa</div>
                                            <div class="col-6 text-end fw-semibold text-danger">AOA 1.000</div>
                                        </div>

                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Valor Entregue</div>
                                            <div class="col-6 text-end fw-bold">AOA 49.000</div>
                                        </div>

                                        <hr>

                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Agente</div>
                                            <div class="col-6 text-end fw-semibold">Mercado 12</div>
                                        </div>

                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Data & Hora</div>
                                            <div class="col-6 text-end fw-semibold">30/12/2025 14:35</div>
                                        </div>

                                        <div class="row mb-2">
                                            <div class="col-6 text-muted">Referência</div>
                                            <div class="col-6 text-end fw-semibold">PX-LEV-90321</div>
                                        </div>

                                        <hr>

                                        <!-- Footer -->
                                        <div class="text-center text-muted">
                                            <small>Guarde este comprovativo</small><br>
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

            $('#btnConfirmar').on('click', function () {

            // mostrar progress
            $('#progressOverlay').removeClass('d-none');

            // simular requisição (trocar por AJAX real)
            setTimeout(function () {

                // esconder progress
                $('#progressOverlay').addClass('d-none');

                // abrir modal do comprovativo
                $('#modalComprovativo').modal('show');

            }, 2500);

            });

        });


})